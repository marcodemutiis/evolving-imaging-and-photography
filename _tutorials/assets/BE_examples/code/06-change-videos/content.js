// Two kinds of video on the web:
// 1. <video> elements: the file is played by the page itself.
// 2. YouTube embeds: an <iframe>, a small window showing a page from youtube.com.

// 1. To use your own video: replace assets/video.mp4 with your own .mp4 file.
const newVideo = chrome.runtime.getURL("assets/video.mp4");

// 2. The YouTube video to show instead. The ID is the part after "v=" in a
//    YouTube address: https://www.youtube.com/watch?v=dQw4w9WgXcQ
const youtubeId = "dQw4w9WgXcQ";

function replaceVideos() {
  document.querySelectorAll("video").forEach((video) => {
    if (video.dataset.replaced) return; // already done
    video.dataset.replaced = "true";

    // A <video> can list several <source> files; remove them and set our own
    video.querySelectorAll("source").forEach((source) => source.remove());
    video.src = newVideo;
    video.loop = true;
    video.muted = true; // browsers only autoplay muted videos
    video.play().catch(() => {});
  });

  const embeds = document.querySelectorAll(
    'iframe[src*="youtube.com/embed"], iframe[src*="youtube-nocookie.com/embed"]'
  );
  embeds.forEach((iframe) => {
    if (iframe.dataset.replaced) return;
    iframe.dataset.replaced = "true";
    iframe.src = `https://www.youtube-nocookie.com/embed/${youtubeId}`;
  });
}

// Run now, and again whenever the page adds new elements (see example 05)
replaceVideos();
new MutationObserver(replaceVideos).observe(document.body, {
  childList: true,
  subtree: true,
});

// Note: on youtube.com itself this does not work well. YouTube's own player
// streams the video in pieces and keeps putting its video back.
