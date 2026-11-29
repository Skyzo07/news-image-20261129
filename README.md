# News Image — Sunday 29 November 2026

A one-page newspaper front page summing up the world's news of
Sunday 29 November 2026, drawn with simple geometric shapes and short
labels so it stays legible at about 300 pixels across.

## The image

- **Masthead:** "SUNDAY 29 NOVEMBER 2026".
- **Lead story:** Spain votes today — a red-and-yellow ballot box beside
  the headline "SPAIN VOTES TODAY" and the line "38.7m VOTE TODAY".
- **Middle row:** Taiwan decides (atom and ballot), the Afghan school
  blast (schoolhouse and books), and the California quake (cracked ground).
- **Bottom row:** Netanyahu's unity offer (rotation arrows) and the Davis
  Cup final today (tennis ball and trophy).
- **Footer:** the real sources for the six stories.

## The six stories

1. **Spain votes today** — Snap general election, polls 09:00–20:00 CET.
   38.7 million eligible voters choose 350 Congress seats; 176 are needed
   for a majority. The PP leads the final polls and Vox may hold the
   balance. (Reuters, Al Jazeera, BBC)
2. **Taiwan results finalised overnight** — The Central Election Commission
   update at 00:20 on 29 November (Taiwan time): the KMT won 11 of 22
   mayor and county posts, the DPP 10, and an independent 1. Nuclear
   referendum No. 22 passed, 7,434,677 yes to 4,557,768 no (62%).
   (Taiwan Central Election Commission, Focus Taiwan / CNA)
3. **Afghanistan school blast** — Saturday morning in Asadabad, Kunar
   province: an explosion at a primary/middle school, blamed on a
   neighbouring mining-explosives depot, killed 10 people and wounded 110,
   most of them children. Officials cite negligence. (AP)
4. **California earthquake** — Saturday 09:30 PST, magnitude 5.0 off
   Manhattan Beach, felt across Los Angeles, with a 4.6 aftershock at
   11:41. No major damage or injuries reported. (AP, USGS)
5. **Netanyahu unity offer** — Saturday evening, Netanyahu posted on X
   offering rival Gadi Eisenkot the prime minister's chair first in a
   rotation unity government, with himself as alternate PM. Eisenkot was
   tasked by President Herzog to form a government after the inconclusive
   27 October election, with a deadline of 6 December. (Reuters, BBC, NYT)
6. **Davis Cup final today** — Spain beat Great Britain 2–0 on Saturday in
   Bologna (Jodar 6–2, 7–5 over Norrie; Alcaraz 6–2, 6–1 over Fery).
   The final against holders Italy is on Sunday 29 November at 15:00 CET.
   (AP, ESPN)

## How it was built

The image was drawn from scratch in this session with a Python/PIL
script (`render.py`, kept beside the entry folder, not shipped): every
panel is hand-placed rectangles, ellipses, polygons and lines, and every
label is set in DejaVu Sans. `main.ts` (Node 22, standard library only)
copies `entry.png` to the output directory and verifies the PNG magic
bytes after the copy.

## Verification

- `entry.png` is 1024 × 1024 pixels, PNG, under the 1 MiB limit.
- Ran `MAKEFUN_OUTPUT_DIR=out node main.ts` twice; both runs wrote
  byte-identical output with valid PNG magic bytes.
- Viewed the image at full size and at a 300-pixel downscale: the
  masthead, all six headlines and all six summaries are legible, and no
  text is clipped or garbled. Two layout problems found in that review
  were fixed and re-checked: the lead ballot box first overflowed its
  card, and the "AFGHAN SCHOOL BLAST" headline first wrapped and pushed
  its summary past the card edge.
