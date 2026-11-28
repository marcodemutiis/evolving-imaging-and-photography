// The background script runs in the browser, not in a page.
// It waits for a click on the extension icon in the toolbar.
// Unlike examples 01 to 08, nothing happens until you click.

chrome.action.onClicked.addListener((tab) => {
  // Load music-video.js into the page that is open in the current tab
  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    files: ["music-video.js"],
  });
});
