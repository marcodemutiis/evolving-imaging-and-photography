// A music video made from whatever page is open.
// Inspired by Dina Kelberman's Discernment.crx (2020, music by Negativland).
//
// The idea: the song sets the time, the page provides the images.
// We count beats while the song plays, and on every beat we change something
// on the page. Which change happens depends on the "score" below.

// Clicking the icon again while the video plays stops it.
if (window.musicVideo) {
  window.musicVideo.stop();
} else {
  startMusicVideo();
}

function startMusicVideo() {
  // ---- The song ---------------------------------------------------------
  // Replace assets/song.mp3 with your own song and set its tempo here.
  // (Search "<song name> BPM" online, or tap along with a BPM counter.)
  const song = new Audio(chrome.runtime.getURL("assets/song.mp3"));
  const BPM = 120; // beats per minute

  // ---- What the page gives us ---------------------------------------------
  const images = [...document.querySelectorAll("img")];
  const headlines = [...document.querySelectorAll("h1, h2, h3")];
  const words = ["LOOK", "AGAIN", "CLOSER", "SCROLL", "BELIEVE", "NOTHING"];

  // ---- The score -------------------------------------------------------
  // From which beat on, which effect plays. 16 beats = 8 seconds at 120 BPM.
  const score = [
    { fromBeat: 0, effect: pulseImages },
    { fromBeat: 8, effect: replaceHeadlines },
    { fromBeat: 16, effect: flashPage },
    { fromBeat: 32, effect: everything },
  ];

  // ---- The effects ----------------------------------------------------
  // Each effect gets the number of the current beat (0, 1, 2, ...).

  let enlarged = null; // the image enlarged on the last beat

  function pulseImages(beat) {
    if (enlarged) enlarged.style.transform = ""; // shrink the last one back
    const img = pick(images); // enlarge a new one at random
    enlarged = img;
    if (!img) return;
    remember(img);
    img.style.transition = "transform 0.1s";
    img.style.transform = `scale(1.6) rotate(${beat % 2 ? 6 : -6}deg)`;
    img.style.position = "relative";
    img.style.zIndex = 99999;
  }

  function replaceHeadlines(beat) {
    const headline = pick(headlines);
    if (!headline) return;
    remember(headline);
    headline.textContent = words[beat % words.length];
    headline.style.background = beat % 2 ? "yellow" : "black";
    headline.style.color = beat % 2 ? "black" : "yellow";
  }

  function flashPage(beat) {
    // Every second beat, invert all the colours of the page
    document.documentElement.style.filter =
      beat % 2 ? "invert(1) hue-rotate(180deg)" : "none";
  }

  function everything(beat) {
    pulseImages(beat);
    replaceHeadlines(beat);
    flashPage(beat);
  }

  // ---- The clock ------------------------------------------------------
  // requestAnimationFrame calls loop() about 60 times per second.
  // Each time, we ask the song where it is and work out the beat from that.
  // Reading the time from the song keeps the effects in sync with the music.
  let lastBeat = -1;
  let running = true;

  function loop() {
    if (!running) return;
    const beat = Math.floor((song.currentTime * BPM) / 60);
    if (beat !== lastBeat) {
      lastBeat = beat;
      // The last section of the score that has already started
      const section = score.filter((s) => beat >= s.fromBeat).pop();
      section.effect(beat);
    }
    requestAnimationFrame(loop);
  }

  // ---- Start and stop -------------------------------------------------
  song.addEventListener("ended", stop);

  song
    .play()
    .then(loop)
    .catch(() => {
      // Some pages do not allow sound before you click on them.
      // Then we ask for one click and start from there.
      const note = document.createElement("div");
      note.textContent = "Click anywhere to start the music video";
      note.style.cssText =
        "position:fixed;top:20px;left:20px;z-index:999999;padding:12px;" +
        "background:black;color:yellow;font:16px monospace;";
      document.body.appendChild(note);
      document.addEventListener(
        "click",
        () => {
          note.remove();
          song.play().then(loop);
        },
        { once: true }
      );
    });

  function stop() {
    running = false;
    song.pause();
    restoreAll();
    delete window.musicVideo;
  }

  window.musicVideo = { stop };

  // ---- Helpers ----------------------------------------------------------
  function pick(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  // Before we change an element, we remember how it looked,
  // so the page can be put back when the video ends.
  const originals = new Map();

  function remember(element) {
    if (!originals.has(element)) {
      originals.set(element, {
        style: element.style.cssText,
        html: element.innerHTML,
      });
    }
  }

  function restoreAll() {
    originals.forEach((original, element) => {
      element.style.cssText = original.style;
      element.innerHTML = original.html;
    });
    document.documentElement.style.filter = "";
  }
}
