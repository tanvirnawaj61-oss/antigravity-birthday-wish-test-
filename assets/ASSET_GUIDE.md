# Asset Replacement Guide — Roseglass Atelier

Drop your real assets into these folders (supported image formats: `.jpg`, `.jpeg`, `.png`, `.webp`):

- `public/assets/memories/` — Personal photographs (`memory-01.jpg`–`memory-06.jpg`). Preserve original aspect ratio; recommended max width ~1400–1800px, compressed JPEG/WebP under ~500 KB for fast mobile loading.
- `public/assets/gifts/` — Genuine photographs of confirmed purchased gifts (e.g. `gift-01.jpg`). Never use AI-generated or random stock product images here.
- `public/assets/audio/` — Optional user-provided audio files (`.mp3`, `.m4a`, `.ogg`). Must be original, licensed, user-provided, or public domain. Audio never autoplays.
- `public/assets/decorations/` — Optional pressed flowers, stamps, or decorative imagery.

## Configuring Gifts (Phase 04 — Chapters XVIII & XIX)

Open `src/data/giftInventory.ts`:

1. Place each real photograph inside `public/assets/gifts/` (for example `public/assets/gifts/gift-01.jpg`).
2. Match the file to the item's `id` and set:
   - `imagePath: './assets/gifts/gift-01.jpg'`
   - `status: 'confirmed'` *(only after the item is truly purchased and photographed)*
   - `order`: numeric reveal order (`1`, `2`, `3`, …)
   - `revealStyle`: `'satin-ribbon' | 'pearl-paper' | 'roseglass-display' | 'floating-frame' | 'presentation-stand'`
   - `caption` & optional `hiddenNote`: personal gift message
   - Optional factual metadata: `brand`, `variant`, `description`, `galleryLabel`
3. Items marked `planned`, `optional`, or `purchased` (not yet `'confirmed'`), or items missing a valid `imagePath`, are strictly excluded from the public reveal and collection gallery.

## Configuring Final Birthday Letter & Grand Finale

Open `src/data/finalExperience.ts` and replace bracketed placeholders:
- `finalLetter.envelopeLabel`, `dateLabel`, `salutation`, `paragraphs`, `closingLine`, `signature`, `senderLabel`
- `finale.closingWish`, `signature`

## Configuring Memories, Scrapbook, Dream World & Audio

- **Personal details & optional audio**: `src/data/siteConfig.ts` (`ambientMusicPath`, `voiceMessagePath`, `musicBoxAudioPath`, `paperSoundPath`)
- **Memories**: `src/data/memories.ts`
- **Scrapbook**: `src/data/scrapbook.ts`
- **Birthday Dream World**: `src/data/dreamWorld.ts`
- **Jar of a Thousand Reasons**: `src/data/reasons.ts`

If any asset path is `null` or fails to load, the site gracefully displays a refined placeholder state without breaking navigation.
