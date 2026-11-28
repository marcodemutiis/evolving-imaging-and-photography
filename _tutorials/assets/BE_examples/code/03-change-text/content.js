// Part 1: swap words
// Each pair is: the word to find, and the word to put in its place.
const swaps = {
  "the cloud": "someone else's computer",
  "users": "people",
  "content": "stuff",
};

// We only change the *text* of the page, never its HTML code.
// A TreeWalker visits every piece of text on the page, one by one,
// so links, buttons and layout stay as they are.
// Pages also keep code inside <script> and <style> tags; that is text too,
// but changing it breaks the page, so the filter skips it.
const skip = ["SCRIPT", "STYLE", "NOSCRIPT", "TEXTAREA"];

const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
  acceptNode: (node) =>
    skip.includes(node.parentElement?.tagName)
      ? NodeFilter.FILTER_REJECT
      : NodeFilter.FILTER_ACCEPT,
});

while (walker.nextNode()) {
  const textNode = walker.currentNode;
  let text = textNode.nodeValue;

  for (const [find, replace] of Object.entries(swaps)) {
    // \b means "word boundary", so "content" doesn't match "discontent".
    // "gi" means: every match (g), upper or lower case (i).
    const pattern = new RegExp(`\\b${find}\\b`, "gi");
    text = text.replace(pattern, (match) => {
      // Keep a capital letter at the start of a sentence: "Content" -> "Stuff"
      const isCapital = match[0] === match[0].toUpperCase();
      return isCapital ? replace[0].toUpperCase() + replace.slice(1) : replace;
    });
  }

  // Only write back if something actually changed
  if (text !== textNode.nodeValue) {
    textNode.nodeValue = text;
  }
}

// Part 2: add our own paragraph
// After every third paragraph of the page, insert a new <p> written by us.
const paragraphs = document.querySelectorAll("p");

paragraphs.forEach((paragraph, i) => {
  if (i % 3 !== 2) return; // only the 3rd, 6th, 9th, ...

  const ours = document.createElement("p");
  ours.textContent = "This paragraph was not written by this website.";
  ours.style.fontStyle = "italic";
  ours.style.color = "magenta";

  paragraph.after(ours); // place it right after the page's own paragraph
});

// Try: instead of adding a paragraph, replace the text of every paragraph
// with paragraph.textContent = "..." and see what is left of the page.