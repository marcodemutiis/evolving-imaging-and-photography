// This script runs on every page, once the page has loaded.
// "document.body" is the visible part of the page.

// 1. Change the background colour
document.body.style.backgroundColor = "yellow";

// 2. Rotate the page slowly, so we can watch it happen.
//    The transition says: when "transform" changes, take 3 seconds.
document.body.style.transition = "transform 3s";

//    Wait half a second, then turn the page upside down.
setTimeout(() => {
  document.body.style.transform = "rotate(180deg)";
}, 500);

// Try other transforms:
// "rotate(5deg)"   a slightly crooked page
// "scaleX(-1)"     a mirrored page
// "skewX(20deg)"   a slanted page
