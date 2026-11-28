// The images to scatter. Put your own files in the assets folder and list them here.
const images = [
  chrome.runtime.getURL("assets/image1.png"),
  chrome.runtime.getURL("assets/image2.png"),
  chrome.runtime.getURL("assets/image3.png"),
  // An image from the web works too:
  // "https://example.com/my-image.png",
];

const howMany = 20;

// The size of the whole page, not just the visible window
const pageWidth = document.documentElement.scrollWidth;
const pageHeight = document.documentElement.scrollHeight;

function random(min, max) {
  return Math.random() * (max - min) + min;
}

for (let i = 0; i < howMany; i++) {
  const img = document.createElement("img"); // a new, empty image element

  // Pick one of our images at random
  img.src = images[Math.floor(random(0, images.length))];

  // Place it at a random spot, at a random angle, on top of everything
  img.style.position = "absolute";
  img.style.left = `${random(0, pageWidth - 300)}px`;
  img.style.top = `${random(0, pageHeight - 300)}px`;
  img.style.width = "300px";
  img.style.transform = `rotate(${random(0, 360)}deg)`;
  img.style.zIndex = 99999;

  // Let clicks pass through our images, so the page underneath still works.
  // Delete this line to make the images block the page.
  img.style.pointerEvents = "none";

  document.body.appendChild(img); // add it to the page
}
