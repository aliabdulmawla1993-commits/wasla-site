/** Prøver den udgave, der skal udgives (ikke testudgaven): den bliver installeret, åbnet og brugt med rigtige tryk på skærmen. Underskriften er kun til prøven. */
import { execFileSync } from "node:child_process";
import fs from "node:fs";

const ud = process.argv[2], ID = "com.mitnour.app";
/** Simulatoren kan være væk et øjeblik, når maskinen har travlt. Så ventes der, og der prøves igen */
const adb = (...a) => { for (let i = 0; ; i++) try { return execFileSync("adb", a, { maxBuffer: 1 << 28 }); } catch (e) { if (i > 4 || !/device offline|: closed|no devices|device .*not found/.test(String(e.stderr))) throw e; execFileSync("sleep", ["4"]); try { execFileSync("adb", ["reconnect", "offline"], { stdio: "ignore" }); execFileSync("timeout", ["60", "adb", "wait-for-device"]); } catch { /* prøv igen */ } } };
const sh = (c) => adb("shell", c).toString().trim(), wait = (ms) => new Promise((r) => setTimeout(r, ms));
let bad = 0;
const check = (ok, hvad, mere = "") => { console.log(`${ok ? "OK  " : "FEJL"} ${hvad} ${mere}`); if (!ok) bad++; };
const shot = (n) => fs.writeFileSync(`${ud}/u-${n}.png`, adb("exec-out", "screencap", "-p"));
/** Midten af det første felt med teksten, sådan som telefonens egen oplæser ser skærmen. */
const find = (t) => { const x = sh("uiautomator dump /sdcard/u.xml >/dev/null 2>&1; cat /sdcard/u.xml 2>/dev/null || true"); for (const n of x.match(/<node[^>]*>/g) ?? []) if (["text", "content-desc"].some((a) => (n.match(new RegExp(` ${a}="([^"]*)"`)) ?? [])[1]?.includes(t))) { const b = n.match(/bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/).slice(1).map(Number); if (b[2] > b[0] && b[3] > b[1]) return [(b[0] + b[2]) >> 1, (b[1] + b[3]) >> 1]; } return null; };
const ses = async (t, sek = 60) => { for (const t0 = Date.now(); Date.now() - t0 < sek * 1000; await wait(1500)) { const f = find(t); if (f) return f; } return null; };
const tryk = async (t, sek) => { const f = await ses(t, sek); if (f) sh(`input tap ${f[0]} ${f[1]}`); return !!f; };
const front = () => new RegExp(ID).test(sh("dumpsys activity activities | grep -m1 -E 'topResumedActivity|mResumedActivity' || true"));

sh("settings put global hide_error_dialogs 1; settings put system screen_off_timeout 1800000"); await wait(40_000); // en helt ny telefon har travlt lige efter start
adb("install", `${ud}/udgave.apk`); sh("am broadcast -a android.intent.action.CLOSE_SYSTEM_DIALOGS >/dev/null; am force-stop com.google.android.apps.nexuslauncher; input keyevent 82; logcat -c");
console.log("   ", sh(`dumpsys package ${ID} | grep -E 'versionName|versionCode|targetSdk' | tr -s ' ' | tr '\\n' ' '`));
check(/not debuggable/.test(sh(`run-as ${ID} id 2>&1 || true`)), "det er den rigtige udgave, som ingen kan kigge ind i");
sh(`am start -W -n ${ID}/.MainActivity`);
check(await ses("Good stories", 90), "forsiden vises"); shot("1-forside");
check(await tryk("Watch a story"), "en historie kan åbnes");
let ms = ""; for (let i = 0; i < 20 && !/state=(PLAYING|3)/.test(ms); i++) { await wait(1500); ms = sh("dumpsys media_session | grep -A25 'Mit Nour' | head -40 || true"); } await wait(3000); shot("2-historie");
check(/state=(PLAYING|3)/.test(ms), "stemmen fortæller, og låseskærmen ved det");
sh("input keyevent 26"); await wait(40_000); check(/state=(PLAYING|3)/.test(sh("dumpsys media_session | grep -A25 'Mit Nour' | head -40 || true")), "stemmen fortsætter med slukket skærm"); sh("input keyevent 224; wm dismiss-keyguard; input keyevent 82"); await wait(2500); shot("3-tilbage");
sh("input keyevent 4"); await wait(2500); check(front() && !!(await ses("Good stories", 30)), "tilbageknappen lukker filmen, men ikke appen");
check(!/FATAL EXCEPTION|ANR in com.mitnour.app/.test(sh("logcat -d")), "ingen nedbrud");
check(/targetSdk=36\b/.test(sh(`dumpsys package ${ID} | grep targetSdk`)), "appen peger på Android 36");
console.log(bad ? `${bad} FEJL` : "ALT OK"); process.exit(bad ? 1 : 0);
