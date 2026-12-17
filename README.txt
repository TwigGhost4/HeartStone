HEARTHBOUND v9 — SIMPLE MOBILE UI
A cleaner phone-first interface inspired by chat-style fantasy story apps, while retaining Hearthbound's own visual identity.

UI changes:
- Removed heavy scenic overlays from the active story screen.
- Compact title bar with a simple menu button.
- Clear chat-style story cards and character dialogue.
- Easy-to-read text and stronger contrast.
- Fixed bottom action bar with Abilities, Character, Inventory.
- Simple message composer and Send button.
- Cleaner title, story selection, and character editor styling.
- Keeps the editable premade characters, class choices, saves, and prior game logic.

Install:
Extract the ZIP fully. Keep index.html, manifest.webmanifest, sw.js and portraits folder together. Open index.html in Chrome on Android.


VERSION 17 — RANDOM ADVENTURES
New Story now generates a fresh character, world, opening scene, and NPC cast each time. Continue still loads the saved current adventure. Generated adventures are stored locally on this device.

PWA-READY PACKAGE
Upload the contents of this Hearthbound folder to an HTTPS static host. Open the HTTPS address in Chrome on Android, then use Chrome menu > Install app (or Add to Home screen). Future releases can be deployed to the same address; the service worker cache version must be bumped for each release.


VERSION 18 — FOUR ADVENTURE SAVE SLOTS
- Profile now contains four independent adventure slots.
- Save the current adventure into any empty slot.
- Overwrite asks for confirmation and replaces only the selected slot.
- Load any occupied slot to continue that adventure.
- Autosaving updates only the slot currently being played; a brand-new story does not overwrite an existing slot.
- The existing quick Continue autosave remains available separately.

All saves are stored locally in the browser on this device. Clearing browser site data can erase them; export/backup is not yet included.
