# GitHub Asset Upload Guide — Roseglass Atelier

You can upload personal photographs and audio directly through GitHub's browser interface without using Terminal.

> **Privacy Reminder:** Everything committed to a public GitHub Pages repository is publicly accessible on the internet. Only upload personal photographs or voice recordings if you intend for them to be served on the live site.

## Direct Upload Links
- **Memory Photos**: `https://github.com/tanvirnawaj61-oss/antigravity-birthday-wish-test-/upload/main/public/assets/memories`
- **Gift Photos**: `https://github.com/tanvirnawaj61-oss/antigravity-birthday-wish-test-/upload/main/public/assets/gifts`
- **Audio Files**: `https://github.com/tanvirnawaj61-oss/antigravity-birthday-wish-test-/upload/main/public/assets/audio`
- **Decorations**: `https://github.com/tanvirnawaj61-oss/antigravity-birthday-wish-test-/upload/main/public/assets/decorations`

## How to Upload in Browser
1. Open the matching upload link above.
2. Drag and drop your `.jpg`, `.jpeg`, `.png`, `.webp`, or `.mp3` files onto the page.
3. Click **Commit changes** to `main`.
4. Update the matching path in `src/data/memories.ts`, `src/data/giftInventory.ts`, or `src/data/siteConfig.ts` (for gifts, also set `status: 'confirmed'`).
5. GitHub Actions will automatically rebuild and redeploy the live site.
