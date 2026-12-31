"""Henter oversættelser af Koranens betydning fra QuranEnc.com, sura for sura, og gemmer dem uændret.

Vilkår: https://quranenc.com (ingen ændringer, udgiver, kilde og versionsnummer skal stå der).
ud/t/<sprog>/<sura>.json  = teksten til hvert vers i rækkefølge
ud/n/<sprog>/<sura>.json  = noterne, {vers: note}, kun hvor der er nogen
ud/udgaver.json           = navn og versionsnummer på hver oversættelse
"""
import json, os, time, urllib.request
from concurrent.futures import ThreadPoolExecutor

VALG = {"ar": "arabic_moyassar", "en": "english_saheeh", "ur": "urdu_junagarhi", "fa": "persian_ih", "ku": "kurdish_bamoki", "tr": "turkish_rwwad"}


def hent(sti):
    for i in range(6):
        try:
            r = urllib.request.Request("https://quranenc.com/api/v1/" + sti, headers={"User-Agent": "mitnour.com"})
            with urllib.request.urlopen(r, timeout=60) as f:
                return json.load(f)
        except Exception as e:
            print("igen", sti, e, flush=True)
            time.sleep(4 + i * 6)
    raise SystemExit("kunne ikke hente " + sti)


def gem(sti, data):
    os.makedirs(os.path.dirname(sti), exist_ok=True)
    with open(sti, "w", encoding="utf8") as f:
        json.dump(data, f, ensure_ascii=False, separators=(",", ":"))


def sura(opgave):
    sprog, noegle, n = opgave
    vers = sorted(hent(f"translation/sura/{noegle}/{n}")["result"], key=lambda v: int(v["aya"]))
    assert [int(v["aya"]) for v in vers] == list(range(1, len(vers) + 1)), (sprog, n)
    gem(f"ud/t/{sprog}/{n}.json", [v["translation"].strip() for v in vers])
    noter = {v["aya"]: v["footnotes"].strip() for v in vers if (v["footnotes"] or "").strip()}
    if noter:
        gem(f"ud/n/{sprog}/{n}.json", noter)
    return len(vers), sum(not v["translation"].strip() for v in vers)


alle = {t["key"]: t for t in hent("translations/list/?localization=en")["translations"]}
alle.setdefault("arabic_moyassar", {"key": "arabic_moyassar", "title": "Arabic - Al-Tafsir al-Muyassar"})  # står ikke på listen over oversættelser
gem("ud/udgaver.json", {s: {x: alle[k].get(x) for x in ("key", "title", "version", "description", "last_update")} for s, k in VALG.items()})
with ThreadPoolExecutor(4) as p:
    svar = list(p.map(sura, [(s, k, n) for s, k in VALG.items() for n in range(1, 115)]))
print("vers", sum(a for a, _ in svar), "tomme", sum(b for _, b in svar))
assert sum(a for a, _ in svar) == 6236 * len(VALG)
