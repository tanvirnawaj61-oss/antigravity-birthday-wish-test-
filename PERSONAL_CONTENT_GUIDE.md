# Personal Content Guide — Roseglass Atelier

All personal text, dates, photographs, audio, and gift details live in `src/data/` so you never need to edit React components.

| # | What to Edit | File | Field(s) |
|---|---|---|---|
| 1 | Recipient name | `src/data/siteConfig.ts` | `recipientName`, `opening.invitationNote`, `secretInvitation.recipientLine`, `loveLetter.envelopeLabel`, `loveLetter.salutation`, `finalLetter.recipientPlaceholder` |
| 2 | Sender name | `src/data/siteConfig.ts` & `src/data/finalExperience.ts` | `senderName`, `finalLetter.senderLabel` |
| 3 | Birthday date | `src/data/siteConfig.ts` & `src/data/finalExperience.ts` | `birthdayDate`, `loveLetter.dateLabel`, `finalLetter.dateLabel` |
| 4 | Birthday message | `src/data/dreamWorld.ts` | `celebration.birthdayHeading`, `celebration.afterWishMessage`, `birthdayWish.messageBody` |
| 5 | Memory photographs | `src/data/memories.ts` | Drop files in `public/assets/memories/` and set `imagePath: './assets/memories/memory-01.jpg'` |
| 6 | Memory captions | `src/data/memories.ts` | `caption` |
| 7 | Memory dates | `src/data/memories.ts` | `dateLabel` |
| 8 | Hidden photo notes | `src/data/memories.ts` | `backsideNote` (revealed on 3D flip) |
| 9 | Scrapbook entries | `src/data/scrapbook.ts` | `spreads[].left` & `.right` (`heading`, `dateLabel`, `handwrittenNote`, `footnote`, `stampLabel`) |
| 10 | Handwritten letters | `src/data/siteConfig.ts` & `src/data/finalExperience.ts` | `loveLetter.bodyParagraphs` (Chapter VII) & `finalLetter.paragraphs` (Chapter XX) |
| 11 | Birthday voice message | `src/data/siteConfig.ts` | Drop audio in `public/assets/audio/` and set `audio.voiceMessagePath` |
| 12 | Optional music | `src/data/siteConfig.ts` | `audio.ambientMusicPath`, `audio.musicBoxAudioPath`, `audio.paperSoundPath` |
| 13 | Love Meter messages | `src/data/dreamWorld.ts` | `loveMeter.tiers[].message` |
| 14 | Reasons Jar entries | `src/data/reasons.ts` | `reasonNotes[]` (`message`, `category`, `tone`) |
| 15 | Final birthday dedication | `src/data/finalExperience.ts` | `finale.closingWish`, `finalLetter.supportingText` |
| 16 | Final signature | `src/data/siteConfig.ts` & `src/data/finalExperience.ts` | `loveLetter.signature`, `finalLetter.signature`, `finale.signature` |

## Gift Setup (Chapters XVIII & XIX)
Open `src/data/giftInventory.ts`:
- Draft items start as `planned` or `optional` with `imagePath: null`.
- A gift only appears publicly when **both** `status: 'confirmed'` and a valid `imagePath` (e.g. `'./assets/gifts/gift-01.jpg'`) are set.
