// To use your own sound: replace assets/sound.mp3 with your own .mp3 file.
const soundFile = chrome.runtime.getURL("assets/sound.mp3");

// Or use an mp3 from the web, for example this one from MDN:
// const soundFile = "https://mdn.github.io/shared-assets/audio/t-rex-roar.mp3";

const sound = new Audio(soundFile);

// Instead of adding a listener to every single image, we listen to the whole
// page and check what the mouse has just entered. This also works for images
// that appear later, while scrolling.
document.addEventListener("mouseover", (event) => {
  if (event.target.tagName === "IMG") {
    sound.currentTime = 0; // start from the beginning
    sound.play().catch(() => {
      // Browsers block sound until you have clicked somewhere on the page once.
    });
  }
});

document.addEventListener("mouseout", (event) => {
  if (event.target.tagName === "IMG") {
    sound.pause();
  }
});

// Try: change the speed and pitch with sound.playbackRate = 0.5 (or 2)
