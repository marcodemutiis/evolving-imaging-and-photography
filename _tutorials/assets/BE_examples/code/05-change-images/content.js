// To use your own image: replace assets/replacement.jpg with your own file.
const newImage = chrome.runtime.getURL("assets/replacement.jpg");

// Or use an image from the web:
// const newImage = "https://example.com/my-image.jpg";

function replaceImages() {
  // Every <img> on the page
  document.querySelectorAll("img").forEach((img) => {
    if (img.getAttribute("src") === newImage) return; // already done

    // Websites rarely load an image with "src" alone.
    // "srcset" offers several sizes, and lazy-loading scripts keep the real
    // address in "data-src" until you scroll there. We overwrite all of them.
    img.setAttribute("src", newImage);
    img.setAttribute("srcset", newImage);
    img.setAttribute("data-src", newImage);
    img.setAttribute("data-srcset", newImage);

    // Crop the new image to the size of the old one, so the layout stays intact
    img.style.objectFit = "cover";
  });

  // <picture> elements choose between several <source> files.
  document.querySelectorAll("picture source").forEach((source) => {
    source.setAttribute("srcset", newImage);
  });
}

// Run once now...
replaceImages();

// ...and again every time the page adds something new. Most sites keep
// loading images while you scroll (feeds, galleries, news sites).
// A MutationObserver calls our function whenever the page changes.
const observer = new MutationObserver(replaceImages);
observer.observe(document.body, { childList: true, subtree: true });
