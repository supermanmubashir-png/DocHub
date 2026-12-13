# DocHub

A mobile-first, One UI-inspired offline PWA with an encrypted local document vault.

## Files
- `index.html` — app interface and logic
- `manifest.json` — PWA metadata
- `sw.js` — offline app-shell cache
- `readme.md` — project notes
- `icon.png` — app icon asset

## Included
- DocHub branding and a redesigned Home dashboard
- Samsung One UI-inspired bottom navigation fixed above page content with safe-area support
- Responsive phone, tablet and desktop layout
- Device file picker and drag-and-drop importing
- All imported files encrypted before storage using AES-256-GCM
- PBKDF2-SHA-256 key derivation with 600,000 iterations
- PIN + password setup and unlock; credentials and keys are not persisted
- Lock button, background lock and inactivity timeout
- PDF browser preview, image preview, text editing drafts, favorites and delete
- Encrypted backup export and restore
- Offline app shell via service worker

## Vault security
First launch requires a PIN of 6–12 digits and a password of at least 8 characters. The encryption key is derived in memory and is not persisted. Each imported document (including its filename and metadata) is encrypted with a fresh AES-GCM IV before being written to IndexedDB. Backups contain ciphertext records and vault verification metadata.

**There is no password reset or recovery key.** Losing both credentials makes vault contents unrecoverable. Export an encrypted backup and store it somewhere safe. Browser storage can still be erased by the user or operating system. Use HTTPS so Web Crypto and service workers are available.

## File compatibility
Common document, spreadsheet, presentation, text, image, ebook and archive extensions are recognized. This version includes native browser PDF and image previews plus a simple editable text workspace. Other imported originals are securely stored and can be exported, but full Office editing, PDF page manipulation and OCR are not included yet.

## Publish
Keep all five files in the repository root and publish the `main` branch root through GitHub Pages.
