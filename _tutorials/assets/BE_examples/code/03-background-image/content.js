// To use your own image: replace assets/background.jpg with your own file
// and give it the same name. Then reload the extension in chrome://extensions.

// chrome.runtime.getURL turns a file in the extension folder into an address
// the web page can load. The folder must be listed under
// "web_accessible_resources" in manifest.json.
const image = chrome.runtime.getURL("assets/background.jpg");

// Or use an image from the web instead (some sites block outside images):
// const image = "https://example.com/my-image.jpg";

document.body.style.backgroundImage = `url("${image}")`;
document.body.style.backgroundSize = "cover"; // fill the window
document.body.style.backgroundAttachment = "fixed"; // stay put while scrolling

// Like in example 01, boxes inside the page may cover the image.
// Make them see-through by removing the comment marks below:
// document.querySelectorAll("body *").forEach((element) => {
//   element.style.backgroundColor = "transparent";
// });
