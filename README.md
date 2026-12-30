SLEEPER MANZ — COMMISSION CARD WEBSITE

FILES
- index.html        Main single-page website.
- css/style.css     All visual styling and responsive layout.
- js/data.js        All editable text, prices, image paths, social links, portfolio items and TOS.
- js/main.js        Tab navigation, rendering and TOS popup behavior.
- assets/           Put your image files here.

HOW TO EDIT
1. Open js/data.js.
2. Change artistName, brandName, intro, commissionStatus and footer.
3. Replace the example URLs in links[] and commissionUrl.
4. Add images:
   - Put files in assets/
   - Set images.background, images.cover and images.avatar to their paths.
   - For portfolio, set each item's image property to e.g. "assets/illustration-01.jpg".
5. Add/remove portfolio placeholders by editing the items arrays.
6. Change prices and TOS in the prices and tos objects.

IMAGE NOTES
- Empty image paths intentionally show placeholders.
- Recommended: JPG/WebP for backgrounds and portfolio; PNG/WebP for avatar.
- Background is fixed to the viewport and does not scroll with the page.
- Replace assets/background-placeholder.jpg path in CSS if you prefer a CSS-managed background image.

LOCAL PREVIEW
Open index.html in a browser. For best results, use a local server (for example VS Code Live Server).

LINKS
Replace "#" or example URLs in js/data.js with your own URLs.
External links open in a new tab.

UPDATE: Character price-list artwork is stored at assets/character-price-art.svg and is shown in the Character Illustration price table. The website font is now Poppins.

LAYOUT FIX: The Character Illustration SVG is displayed as one complete artwork. The HTML price table is not duplicated over it.

UPDATE V3: Removed the Request a Commission button from the Price List section.

UPDATE V4: Replaced text/glyph social buttons with the supplied SVG icons. Icon files are stored in assets/icon-*.svg and their paths are configured in js/data.js.

UPDATE V5: Styled the Terms of Services modal scrollbar to match the dark purple and pink website theme.

UPDATE V6 — EMBEDDED YOUTUBE PLAYER
The Animation section in Portfolio now uses an embedded YouTube player (no new tab).
Set portfolio[0].videoUrl in js/data.js to a YouTube watch URL, youtu.be URL, Shorts URL, embed URL, or raw 11-character video ID.
The separate YouTube social button in Important Links still opens the channel link in a new tab.

UPDATE V7 — LOCAL YOUTUBE ERROR 153 FIX
IMPORTANT: Do not open index.html by double-clicking it (file://). YouTube requires an HTTP Referer for embedded playback.
Use START-LOCAL-SERVER.bat on Windows, or run `python -m http.server 5500` from this project folder, then open http://localhost:5500.
The page now declares Referrer-Policy: strict-origin-when-cross-origin and the YouTube iframe uses the normal youtube.com embed endpoint with the local/hosted origin parameter.

UPDATE V9 — PORTFOLIO LIGHTBOX, BLURRED BACKGROUND, IMAGE CONTEXT-MENU DETERRENT
- Portfolio images open in a full-screen lightbox when clicked; close with X, outside click, or Escape.
- The fixed site background image is blurred independently from the foreground content. Adjust `filter: blur(7px)` in css/style.css to change blur strength.
- Right-click context menu and image dragging are blocked on image areas as a casual deterrent. This is not DRM: images remain downloadable through browser developer tools, page source, cache, or network requests. Do not publish sensitive/unlicensed originals.

UPDATE V10 — FIXED BACKGROUND VISIBILITY
Fixed the stacking order: the fixed background layer now sits at z-index: 0, while the main card sits above it at z-index: 1. This prevents the body background from painting over the background image layer. Keep the background file path configured in SITE_DATA.images.background in js/data.js, e.g. "assets/background.jpg".

UPDATE V11 — BACKGROUND ASSET PATH RESOLUTION
- Background asset paths are now resolved against document.baseURI, so paths are relative to index.html/project root rather than the CSS file.
- Spaces in filenames are encoded by URL().
- The background is applied only after the browser confirms the image loaded. Failed paths produce a useful console error.
- Set the background/cover/avatar paths in js/data.js. The image files themselves must exist in the assets folder with exactly matching names and extensions.
