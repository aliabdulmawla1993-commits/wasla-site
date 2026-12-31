# Biografen (cases/bio.html)

Salen er bygget i `plan_s.py` (vægge, trin, loft, sæder) med byggeklodserne fra `tools/taarn`. Lyset er regnet ud i tre lag:
salens lamper, lærredets venstre halvdel og lærredets højre halvdel. Mens filmen kører, måler siden billedets farver, og så skifter lyset i salen med.

1. `python3 tekstur_s.py` laver tæppet og læderets korn.
2. `python3 saedeforb.py && node saede.mjs ud/saede_raa.json ud/saede_lod.json` laver stolen i tre detaljegrader.
3. `AW=2048 AH=1024 python3 saml_s.py rum 220 300 && node ../taarn/pak.mjs ud/rum ud/rum.bin 0.0012` regner lyset ud (ca. 12 min).
4. `node publikum.mjs ../figur/ud ud/folk.bin` laver publikum af vores egne mennesker (byg dem først med `tools/figur/gaester.sh 1.0 clara,david,jens,vera,amal,bo,leo,ida`): otte personer, to stillinger hver, fint og let. `python3 ting_s.py ud/ting.bin` laver popcorn, sodavand og nachos.
5. Kopier `rum.bin`, `rum-l?.webp`, `rum-t.webp`, `saede.bin`, `saede-lys.webp`, `folk.bin` og `ting.bin` til `media/bio`, og hæv `V` i `cases/bio-sal.js`.

`side/` er sidens dele: `saml.py` sætter `scene.html`, `css.txt` og `js.txt` sammen til `cases/bio.html`.
`film/` er de seks film på lærredet. De er optaget i vores egne 3D-verdener med `optag.mjs`, musikken laves i `lyd.py`, og plakaterne i `plakat.mjs`, `plakat.html` og `plakat2.mjs`.
