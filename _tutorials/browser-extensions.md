---
title: "Browser Extensions"
title_de: "Browser Extensions"
description: "Change any web page from inside the browser: nine small Chrome extensions, from a red background to a music video."
description_de: ""
order: 9
published: true
---

<!--examples: https://docs.google.com/document/d/1AKkm0FaDOA_X2KPPjugay778GXnsdFOROzxtuu1Z7Nk/edit?tab=t.0-->


<div class="lang-en" markdown="1">

## Overview

A browser extension is a small program that sits between you and every website you visit. It can read a page, change it, add to it or hide parts of it, before you see it. Ad blockers, translators and password managers are extensions, and so are artworks that rewrite the web, such as Dina Kelberman's *Discernment.crx* (2020).

This tutorial walks through nine examples. Each one is a folder of two or three files: a `manifest.json` that tells Chrome what the extension is and where it runs, and a script or stylesheet that Chrome adds to the page.

By the end of the tutorial you will be able to:

- load your own extension into Chrome and update it
- change the colours, images, videos and sounds of any web page
- make an extension that only runs on one website
- trigger changes with a click and time them to music

## Software and Tools

- [Google Chrome](https://www.google.com/chrome/) (other Chromium browsers such as Brave or Edge work the same way)
- A code editor, for example [Visual Studio Code](https://code.visualstudio.com/) 

## Before you start

Download the examples: [all-examples.zip]({{ site.baseurl }}/tutorials/assets/BE_examples/download/all-examples.zip). Unzip the file.

![Chrome Extensions Page]({{ site.baseurl }}/tutorials/assets/BE_chrome_extensions.jpg)

To load an example into Chrome:

1. Open `chrome://extensions` in the address bar.
2. Turn on **Developer mode** (top right).
3. Click **Load unpacked** and choose one example folder, for example `02-background-rotate`.
4. Open or reload any web page.

When you change a file, click the reload arrow on the extension's card in `chrome://extensions`, then reload the page. Switch an extension off with its toggle before you try the next one.

The download also contains a `test-page` folder. Some websites block outside images and sounds, but the test page always works. To use it, click **Details** on the extension, turn on **Allow access to file URLs**, and open `test-page/index.html` in Chrome.

***

## Changing the page

The simplest extensions add a stylesheet or a script to every page. Where they run is set by `"matches"` in `manifest.json`: `"<all_urls>"` means every website.

**01 Background**

![The test page with a red background]({{ site.baseurl }}/tutorials/assets/BE_01-background.jpg)

An extension made of CSS only: it paints the background of every page red.

`manifest.json`
```json
{% include_relative assets/BE_examples/code/01-background/manifest.json %}
```

`style.css`
```css
{% include_relative assets/BE_examples/code/01-background/style.css %}
```

[Download 01-background.zip]({{ site.baseurl }}/tutorials/assets/BE_examples/download/01-background.zip)

*Try:* remove the comment marks at the bottom of `style.css`. Which sites fall apart, and which still hold together?

**02 Background and rotate**

![The test page turned upside down on a yellow background]({{ site.baseurl }}/tutorials/assets/BE_02-background-rotate.jpg)

The same idea in JavaScript, which lets us do things over time: the page turns upside down over three seconds.

`manifest.json`
```json
{% include_relative assets/BE_examples/code/02-background-rotate/manifest.json %}
```

`content.js`
```js
{% include_relative assets/BE_examples/code/02-background-rotate/content.js %}
```

[Download 02-background-rotate.zip]({{ site.baseurl }}/tutorials/assets/BE_examples/download/02-background-rotate.zip)

*Try:* replace the rotation with one of the other transforms listed at the end of the script.

***

## Replacing images and media

To use our own files in a page, the extension has to share them: the `assets` folder is listed under `"web_accessible_resources"` in `manifest.json`, and `chrome.runtime.getURL()` turns a file name into an address the page can load. To use your own image, sound or video, replace the file in `assets` with one of the same name.

**03 Background image**

![The test page in front of a striped background image]({{ site.baseurl }}/tutorials/assets/BE_03-background-image.jpg)

Puts `assets/background.jpg` behind every page.

`manifest.json`
```json
{% include_relative assets/BE_examples/code/03-background-image/manifest.json %}
```

`content.js`
```js
{% include_relative assets/BE_examples/code/03-background-image/content.js %}
```

[Download 03-background-image.zip]({{ site.baseurl }}/tutorials/assets/BE_examples/download/03-background-image.zip)

*Try:* replace `background.jpg` with your own image.

**04 Change images**

![Every image on the test page replaced with the same picture]({{ site.baseurl }}/tutorials/assets/BE_04-change-images.jpg)

Replaces every image on the page with `assets/replacement.jpg`. Websites keep loading images while you scroll, so a `MutationObserver` runs the replacement again whenever the page changes.

`manifest.json`
```json
{% include_relative assets/BE_examples/code/04-change-images/manifest.json %}
```

`content.js`
```js
{% include_relative assets/BE_examples/code/04-change-images/content.js %}
```

[Download 04-change-images.zip]({{ site.baseurl }}/tutorials/assets/BE_examples/download/04-change-images.zip)

*Try:* open a news site and an online shop. On which kind of site does the replacement change the meaning of the page most?

**05 Change videos**

![A video on the test page replaced with a game-of-life animation]({{ site.baseurl }}/tutorials/assets/BE_05-change-videos.jpg)

Replaces video files and YouTube embeds. A `<video>` is a file the page plays itself; a YouTube embed is an `<iframe>`, a window onto a page from youtube.com, so we only need to change its address.

`manifest.json`
```json
{% include_relative assets/BE_examples/code/05-change-videos/manifest.json %}
```

`content.js`
```js
{% include_relative assets/BE_examples/code/05-change-videos/content.js %}
```

[Download 05-change-videos.zip]({{ site.baseurl }}/tutorials/assets/BE_examples/download/05-change-videos.zip)

*Try:* change `youtubeId` to another video.

**06 Sound on hover**

Plays `assets/sound.mp3` whenever the mouse moves over an image. Browsers block sound until you have clicked on a page once, so click somewhere first.

`manifest.json`
```json
{% include_relative assets/BE_examples/code/06-sound-on-hover/manifest.json %}
```

`content.js`
```js
{% include_relative assets/BE_examples/code/06-sound-on-hover/content.js %}
```

[Download 06-sound-on-hover.zip]({{ site.baseurl }}/tutorials/assets/BE_examples/download/06-sound-on-hover.zip)

*Try:* switch to the online mp3 in the comment, or change `sound.playbackRate`.

**07 Add images**

![Round coloured images scattered over the test page]({{ site.baseurl }}/tutorials/assets/BE_07-add-images.jpg)

Instead of changing what is there, this one adds: 20 images at random positions, on top of everything.

`manifest.json`
```json
{% include_relative assets/BE_examples/code/07-add-images/manifest.json %}
```

`content.js`
```js
{% include_relative assets/BE_examples/code/07-add-images/content.js %}
```

[Download 07-add-images.zip]({{ site.baseurl }}/tutorials/assets/BE_examples/download/07-add-images.zip)

*Try:* add your own images to the `assets` folder and to the list.

***

## One website only

**08 Instagram alt text**

![Instagram posts with their alt text written over the images]({{ site.baseurl }}/tutorials/assets/BE_08-instagram-alt-text.jpg)

This extension only runs on instagram.com, set by `"matches"` in `manifest.json`. Every image on Instagram carries an alt text, a description meant for screen readers, and many are written automatically by Instagram's image recognition. The extension writes that hidden description on top of each image.

`manifest.json`
```json
{% include_relative assets/BE_examples/code/08-instagram-alt-text/manifest.json %}
```

`content.js`
```js
{% include_relative assets/BE_examples/code/08-instagram-alt-text/content.js %}
```

`style.css`
```css
{% include_relative assets/BE_examples/code/08-instagram-alt-text/style.css %}
```

[Download 08-instagram-alt-text.zip]({{ site.baseurl }}/tutorials/assets/BE_examples/download/08-instagram-alt-text.zip)

*Try:* scroll through your feed and read only the labels. What does Instagram see in the images, and what does it leave out?

***

## Click to play

**09 Music video**

![The test page during the music video, with headlines replaced by single words]({{ site.baseurl }}/tutorials/assets/BE_09-music-video.jpg)

Inspired by [Discernment.crx](https://negativland.com/discernment-crx) by Dina Kelberman (2020, music by Negativland). This extension does nothing until you click its icon in the toolbar (pin it in the puzzle-piece menu first). Then it plays a song and changes the page on every beat. A background script waits for the click and loads `music-video.js` into the page. Click again to stop.

`manifest.json`
```json
{% include_relative assets/BE_examples/code/09-music-video/manifest.json %}
```

`background.js`
```js
{% include_relative assets/BE_examples/code/09-music-video/background.js %}
```

`music-video.js`
```js
{% include_relative assets/BE_examples/code/09-music-video/music-video.js %}
```

[Download 09-music-video.zip]({{ site.baseurl }}/tutorials/assets/BE_examples/download/09-music-video.zip)

*Try:* replace `song.mp3` with your own song, set its `BPM`, and write a new effect for the score.

***

## Browser Extensions as Artistic Medium

Artists have used browser extensions since the early 2010s to work directly inside the space where we spend our screen time. An extension needs no gallery and no website of its own: it travels with the viewer and turns any page, feed or search into material. The works below are grouped by what they do with the browser.

## Rewriting the page

### Rafaël Rozendaal, *Abstract Browsing*, 2014

Abstract Browsing turns any website into a composition of flat coloured blocks, one for each element of the page, with the colours changing every few seconds. Links stay active, so you can keep surfing an internet reduced to its layout. Code by Reinier Feijen.

More info: [abstractbrowsing.net](https://www.abstractbrowsing.net/)

### Dina Kelberman, *Discernment.crx*, 2020

A music video in the form of an extension, for the song "Discernment" by Negativland. Once started, it manipulates whatever website is open in time with the music, turning news sites, shops and encyclopedias into footage for the video.

More info: [dinakelberman.com/#discernment](https://dinakelberman.com/#discernment)

### Natalia Vish, *Reveal hidden 1.0*, 2017

A Chrome extension that erases the borders between web pages. It was never released in the Chrome Web Store and is documented as a video.

More info: [vimeo.com/219208503](https://vimeo.com/219208503)

### Miklos Pataky and Carl Jamilkowski, *NonAd Block*

<!-- TODO: year not found -->

An inverted ad blocker: it hides every piece of content that is *not* an ad, showing the web the way advertisers would like you to see it.

More info: [chromewebstore.google.com/detail/nonad-block](https://chromewebstore.google.com/detail/nonad-block/mjdphmpknkepficogfmnfhabmlngggip)

## The browser as exhibition space

### The Bad Vibes Club (Sam Mercer and Matthew de Kersaint Giraudeau), *Interruptions*, 2016

Commissioned by Field Broadcast, Interruptions inserts pop-up artworks into everyday browsing. Which works appear depends on the time of day and the sites you visit; they interrupt without blocking.

More info: [wro2017.wrocenter.pl/en/works/interruptions](https://wro2017.wrocenter.pl/en/works/interruptions/)

### arebyte, *Real-Time Constraints*, 2020

An exhibition delivered entirely as a browser plug-in, curated by Rebecca Edwards with Luba Elliot, with works by Gretchen Andrew, Sofia Crespo X Dark Fractures, DISNOVATION, Jake Elwes, Ben Grosser, Libby Heaney and Joel Simon. The works appear as pop-ups spread across a typical working day, at the same time for every viewer worldwide.

More info: [arebyte.com/real-time-constraints](https://www.arebyte.com/real-time-constraints)

### KUNSTSURFER, *Kunstsurfer*, 2021

<!-- TODO: check year and collective members -->

An ad blocker that does not leave the space empty: it finds advertising areas on websites and fills them with artworks, curated as a changing programme of online exhibitions.

More info: [kunstsurfer.org](https://kunstsurfer.org/)

### Eugene Yiu Nam Cheung (founding editor), *The Decolonial Hacker*, 2020

<!-- TODO: check year; earliest dated text on the site is 2021 -->

An extension that "hacks" the websites of cultural institutions. When you visit one of them, the page dissolves to reveal a commissioned text examining that institution through decolonial politics: looted objects, funding sources, labour conditions.

More info: [decolonialhacker.org](https://decolonialhacker.org/)

### Min Kim, *Ecological Strangers*, 2022

An "anti-productivity" extension. Every hour it blocks the browser completely and replaces it with pop-ups and soundscapes of the nameless species living near the user.

More info: [mintothek.com/Ecological-Strangers-1](https://mintothek.com/Ecological-Strangers-1)

## Confusing the platform

### Ben Grosser, *Go Rando*, 2017

Each time you click "Like" on Facebook, Go Rando picks one of the six reactions at random. Over time your profile looks emotionally balanced, and Facebook can no longer tell which of your feelings are real.

More info: [bengrosser.com/projects/go-rando](https://bengrosser.com/projects/go-rando/)

### Ben Grosser, *Instagram Demetricator*, 2019

Hides all the numbers on Instagram: followers, likes, comments. Part of Grosser's Demetricator series, which began with Facebook Demetricator in 2012. The Chrome version was forced off the Web Store by Instagram in 2020.

More info: [bengrosser.com/projects/instagram-demetricator](https://bengrosser.com/projects/instagram-demetricator/)

### Ben Grosser, *Not For You*, 2020

An automated "confusion system" that browses TikTok on its own, clicking videos, hashtags and users to mislead the recommendation algorithm and surface what the For You feed usually hides.

More info: [bengrosser.com/projects/not-for-you](https://bengrosser.com/projects/not-for-you/)

### Daniel C. Howe, Helen Nissenbaum and Mushon Zer-Aviv, *AdNauseam*, 2014

An ad blocker that also clicks every ad, quietly, in the background. The flood of clicks makes the user's tracking profile useless: privacy through obfuscation. Google banned it from the Chrome Web Store in 2017.

More info: [adnauseam.io](https://adnauseam.io/)

### !Mediengruppe Bitnik, *Refuse To Be Human*, 2020

Changes the browser's identity to that of a search-engine bot (Yandex, and in a later edition Baidu), giving access to the "grey web": content that websites show only to bots, sometimes including pages that are paywalled for humans.

More info: [bitnik.org/refuse](https://wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww.bitnik.org/refuse)

### !Mediengruppe Bitnik with Gordan Savičić and Selena Savić, *1 ⭐ Review Tour Browser Extension*, 2024

Shows only the one-star reviews on Google Maps, turning every landmark, museum and restaurant into a tour of complaints, and with it the power of rating systems.

More info: [bitnik.org/1srt-browser](https://wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww.bitnik.org/1srt-browser)

### Tega Brain, *Slop Evader*, 2025

Filters web searches to content published before 30 November 2022, the day ChatGPT was released to the public, as a simple form of refusal against AI-generated content.

More info: [tegabrain.com/Slop-Evader](https://tegabrain.com/Slop-Evader)

## The browser looks back

### Maya Man, *Glance Back*

<!-- TODO: year not found, around 2021 -->

Once a day, at a random moment when you open a new tab, Glance Back takes your photo and asks what you are thinking about. Over time it builds a private diary of the hours spent facing the screen, seen from the computer's side.

More info: [glanceback.info](https://glanceback.info/)

### Jonas Lund, *Selfsurfing*, 2012

A live replica of the artist's own browser: the extension shows, page by page, whatever Lund is browsing, as it happens.

More info: [jonaslund.com/works/selfsurfing](https://jonaslund.com/works/selfsurfing/)

## Small gestures

Not every extension needs to be a major work. These small ones are good models for a first project.

- Rob Dubbin, *My Stupid Friend*: replaces every instance of "ChatGPT" with "my stupid friend". [chromewebstore.google.com/detail/my-stupid-friend](https://chromewebstore.google.com/detail/my-stupid-friend/bgdikpijpfecoamhikjhlaiheiijpinj)
- Jordan West, *News Feed Eradicator*: replaces the feed on Facebook, X, Reddit and others with a quote. Not an artwork, but a widely used example of an extension that removes rather than adds. [github.com/jordwest/news-feed-eradicator](https://github.com/jordwest/news-feed-eradicator)
- *SFPC_Malware_Anthology.zip*, 2023: playful "malware" by students of the School for Poetic Computation, several of them Chrome extensions, such as a browser you navigate by shooting links, or Furbies covering every non-HTTPS page. [rhizome.org/editorial/2023/feb/07/sfpc_malware_anthologyzip](https://rhizome.org/editorial/2023/feb/07/sfpc_malware_anthologyzip/)

***

## Resources

- Chrome extension documentation: [developer.chrome.com/docs/extensions](https://developer.chrome.com/docs/extensions)
- Content scripts: [developer.chrome.com/docs/extensions/develop/concepts/content-scripts](https://developer.chrome.com/docs/extensions/develop/concepts/content-scripts)

</div>

<div class="lang-de" markdown="1">

<!-- TODO: German version, once the English is final -->

</div>