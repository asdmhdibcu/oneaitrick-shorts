# Asad edit analysis — Rishtay script v1 → v2 (2026-12-10)

Asad edited 11 of 29 blocks (T01–T06, T09, T14, T18, T23, T25, T27) and asked Muse to analyse the changes and apply the same style to the rest.

## What Asad changed (diff vs Claude v1)
- **T01:** "Ek lambi khamoshi" → "zyada dair tak khamoshi"; "Ek raat... lag gaya" → "wo ik raat... lagne laga"; "yeh sirf ehsaas nahi" → "yeh sirf ik ehsaas nahi"; year spoken English-first: "twenty twenty one yani do hazaar ikkees".
- **T02:** "saaf kar doon" → "clear kar doon"; "talaq" → "talaaq"; "koi ek qaumi record" → "koi ek national ya qaumi record".
- **T03:** "To numbers" → "tu numbers"; "Ek chhota sa test." → "Ek chhota sa test karte hain."; "Jawab sirf aap ke dil mein" → "Jawab sirf aap apne zehan mein rakhy"; "hamsafar" → "hamsafar yani wife".
- **T04:** "ana, ya rishta?" → "anaa, ya phr rishta?"; "Doosra." → "Doosra sawal."
- **T05:** "paanch dabao" → "paanch dabao yani pressure".
- **T06:** "Ana." → "anaa."
- **T09:** "sabaq saaf hai" → "sabaq bht clear hai".
- **T14:** "hamari taaqat bhi hain" → "hamari ik qism ke taaqat bhi hain"; "bimari mein saath" → "bimari mein saath dena".
- **T18:** numbers in digits: "2023 mein pachaasi hazaar the... 2024 mein 91000... 2025 mein, ek lakh se zyada" — **Islamabad numbers kept** (decision made; "khabron ke mutabiq" guardrail kept).
- **T23:** "Is ka jawab difa nahi" → "Is ka jawab lame excuses nahi".
- **T25:** "talaq nabbe din tak" → "talaq 90 days tak"; "pachpan joron" → "fifty five couples".
- **T27:** "teen sunehri jor" → "teen solutions"; "sulah ka mindset" → "sulah karny ka mindset".

## Asad's style rules (inferred, applied to the rest)
- **R1 — Natural Pakistani code-switching:** English words stay where Pakistanis actually use them (clear, national, wife, pressure, lame excuses, solutions, fifty five, 90 days, twenty twenty one). Don't over-Urdu-ise.
- **R2 — "yani" explainer:** formal/hard word + yani + easy or English word (hamsafar yani wife; dabao yani pressure; twenty twenty one yani do hazaar ikkees).
- **R3 — Numbers the way he says them:** years English-first or digits (2023, 2024, 91000), counts mixed (fifty five, 90 days). On-screen digits unchanged; voice text must match his spoken form.
- **R4 — Speech-first spellings:** long vowels doubled (anaa, talaaq); casual Roman (tu, phr, bht, ik, karny). Production script keeps his word choices and consistent spellings; only clear typos normalised (rath → raat, chath → chhat).
- **R5 — Simpler, more direct phrasing:** everyday words over literary ones (zyada dair tak khamoshi; zehan mein rakhy; test karte hain; saath dena).

## Applied to untouched blocks (v2)
- T07/T28: "Ana" → "Anaa" (R4 consistency).
- T11: "shaadi se itminan" → "shaadi se itminan, yani sukoon" (R2).
- T12: "bataye gaye asbaab hain" → "batayi gayi wajahen hain" (R5); guardrail wording unchanged.
- T13: "chaubees ghante" → "24 ghante" in text, spoken "chaubees ghante" (R3).
- T16: "chaar sau chhiyaasi" → "486" in text, spoken "chaar sau chhiyaasi" (R3).
- T19: "talaq" → "talaaq" (R4); "koi tehqeeq nahi" → "koi research nahi" (R1).
- T25: "talaq ka notice" → "talaaq ka notice" (R4).
- T26: "Police: pandrah" → "Police: 15" in text, spoken "pandrah" (R3); helpline stays digit-by-digit words.
- T08/T10/T15/T17/T20/T21/T22/T24/T29: already in his style (research, scroll, Phubbing, trained counselor, subscribe) — left as written; "Yaani" normalised to "yani" (T10).

## Voice-text consequence (for Claude at lock)
Urdu-script voice text must carry numbers exactly as Asad speaks them: "twenty twenty one" → ٹونٹی ٹونٹی ون style transliteration where he chose English; "fifty five" → ففٹی فائیو; "90 days" → نائنٹی ڈیز; digit counts (91000, 486, 24, 15) spoken as noted per block. Fact-ledger on-screen wording unchanged except number formatting already matches (digits on screen).
