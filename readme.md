# DocHub

A responsive, One UI-inspired, offline-first document PWA with optional encrypted storage.

## PIN and password are optional
DocHub opens directly without asking for a PIN or password. Normal Library files are stored in the browser's IndexedDB. To protect selected files, open **Vault**, create a PIN and password, then add files to that Vault or use a file's **Move to Secure Vault** action.

Vault files are encrypted before being written to IndexedDB using AES-256-GCM and a PBKDF2-SHA-256 key derived from the PIN and password (600,000 iterations). The key and credentials are kept only in memory during an unlocked session. The normal Library is not encrypted; use the optional Vault for files that need encryption.

There is no password reset or recovery key. If both credentials are lost, vault contents cannot be decrypted. Export an encrypted vault backup and keep your credentials safe. Browser storage can still be cleared by the user or operating system.

## Document editing
DOCX, XLSX, PPTX, legacy DOC/XLS/PPT, RTF, OpenDocument, CSV, text, Markdown, HTML and SVG editing is provided by the MIT-licensed `@p10node/office-engine` v0.21.0 embedded in the browser through its standalone build. The pinned editor bundle is downloaded from jsDelivr the first time an editable Office document is opened and then cached by the service worker for later offline sessions. Saved document bytes are written back to the correct DocHub storage (Library or encrypted Vault).

PDFs use the browser PDF viewer in this build and are read-only; the private notes field does not modify existing PDF page content. Full PDF text editing/annotation is not part of this editor integration.

**Touch limitation:** the Office engine documents its editing UI as primarily mouse/keyboard oriented. On touch-only screens, reading/scrolling/zooming works, but some spreadsheet cell-drag selection and slide-shape movement are limited. Complex edits are best on a device with a mouse and keyboard.

Office engine license: MIT © p10node. See https://github.com/p10node/office-engine/blob/main/LICENSE.

## Android file opening
The installed PWA registers as a file **share target** on supported Android browsers. From the Android Files app, use **Share → DocHub** to pass a file into the DocHub Library. The app also declares the File Handling API for desktop Chromium PWAs.

Android Chrome does not currently support the PWA File Handling API's direct operating-system **Open with** registration. Therefore this web app cannot guarantee it will appear in Android's direct Open with list. The Android share sheet route is the PWA-compatible alternative. If DocHub is not listed, install the PWA from the browser and try again.

## Offline
The app shell is precached. Office editing requires one initial download of the pinned editor bundle; the service worker caches it after a successful fetch. Shared-file receiving and PWA installation require a supporting browser and HTTPS.

## Publish
Keep the five files in the repository root and publish the `main` branch root using GitHub Pages.
