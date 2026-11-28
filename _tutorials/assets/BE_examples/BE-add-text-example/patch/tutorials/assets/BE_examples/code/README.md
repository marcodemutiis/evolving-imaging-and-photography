# Chrome extension examples

Ten small Chrome extensions that change web pages directly. There's no popup: each one is a folder with a `manifest.json` and a script or stylesheet that Chrome adds to the page.

## Install an example

1. Open `chrome://extensions` in Chrome.
2. Turn on **Developer mode** (top right).
3. Click **Load unpacked** and choose one example folder (for example `02-background-rotate`).
4. Open or reload any web page.

After you change a file, click the reload arrow on the extension's card in `chrome://extensions`, then reload the page. Switch an extension off with its toggle before you try the next one.

## The examples

| Folder | What it does | What it teaches |
|---|---|---|
| 01-background | Paints every page red | An extension can be just CSS |
| 02-background-rotate | Yellow background, page turns upside down | A content script in JavaScript; `style`, `transition` |
| 03-change-text | Swaps words and adds a paragraph of its own | Changing text without breaking the page (`TreeWalker`); creating a `<p>` |
| 04-background-image | Puts `assets/background.jpg` behind every page | Using files from the extension folder (`web_accessible_resources`, `chrome.runtime.getURL`) |
| 05-change-images | Replaces every image with `assets/replacement.jpg` | `src`, `srcset`, lazy loading; `MutationObserver` for pages that keep loading |
| 06-change-videos | Replaces `<video>` files and YouTube embeds | The difference between a video file and an embedded page (`iframe`) |
| 07-sound-on-hover | Plays `assets/sound.mp3` when the mouse enters an image | Events; the browser's rules on autoplaying sound |
| 08-add-images | Scatters 20 images across the page | Creating new elements |
| 09-instagram-alt-text | On instagram.com only: shows each image's alt text on top of it | `matches` for one website; making the page's machine-readable layer visible |
| 10-music-video | Click the icon: the page becomes a music video in time with `assets/song.mp3` | A toolbar button and a background script instead of running automatically; syncing changes to music |

Examples 01–09 run automatically on every matching page. Example 10 runs only when you click its icon. Pin it in the puzzle-piece menu so the icon stays in the toolbar.

## Test page

`test-page/index.html` has images, a `<picture>`, a `<video>`, a YouTube embed and headings. It's useful when a real website blocks the effect. To use it, click **Details** on the extension in `chrome://extensions`, turn on **Allow access to file URLs**, and open the file in Chrome.

## Good to know

- Extensions can't run on `chrome://` pages or on the Chrome Web Store.
- Some sites block outside images, sounds or videos, or rebuild their pages constantly. Like Discernment.crx, these examples won't work on every website.
- The files in the `assets` folders are placeholders. Replace them with your own files under the same names.
