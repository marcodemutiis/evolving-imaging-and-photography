// This extension only runs on instagram.com (see "matches" in manifest.json).
//
// Every image on Instagram carries an "alt" text: a description meant for
// screen readers. Many of them are written automatically by Instagram's
// image recognition ("May be an image of 2 people and text").
// This extension makes that hidden layer visible, on top of each image.

function labelImages() {
  document.querySelectorAll("img").forEach((img) => {
    if (img.dataset.altLabel) return; // already labelled
    if (img.width < 150) return; // skip profile pictures and icons
    img.dataset.altLabel = "true";

    const label = document.createElement("div");
    label.className = "alt-text-label"; // styled in style.css
    // textContent (not innerHTML) puts the text in as plain text, never as code
    label.textContent = img.alt || "(no alt text)";

    // Put the label in the same box as the image, so it sits on top of it
    const box = img.parentElement;
    if (getComputedStyle(box).position === "static") {
      box.style.position = "relative";
    }
    box.appendChild(label);
  });
}

// Instagram is one long page that keeps loading new posts as you scroll,
// so we label again whenever the page changes (see example 04).
labelImages();
new MutationObserver(labelImages).observe(document.body, {
  childList: true,
  subtree: true,
});
