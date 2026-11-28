---
title: "Browser Extensions"
title_de: "Browser Extensions"
description: "Change any web page from inside the browser: ten small Chrome extensions, from a red background to a music video."
description_de: "Jede Webseite direkt im Browser verändern: zehn kleine Chrome-Extensions, vom roten Hintergrund bis zum Musikvideo."
order: 9
published: true
---

<!--examples: https://docs.google.com/document/d/1AKkm0FaDOA_X2KPPjugay778GXnsdFOROzxtuu1Z7Nk/edit?tab=t.0-->


<div class="lang-en" markdown="1">

## Overview

A browser extension is a small program that sits between you and every website you visit. It can read a page, change it, add to it or hide parts of it, before you see it. Ad blockers, translators and password managers are extensions, and so are artworks that rewrite the web, such as Dina Kelberman's *Discernment.crx* (2020).

This tutorial walks through ten examples. Each one is a folder of two or three files: a `manifest.json` that tells Chrome what the extension is and where it runs, and a script or stylesheet that Chrome adds to the page.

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

**03 Change text**

![The test page with words swapped and a magenta paragraph added]({{ site.baseurl }}/tutorials/assets/BE_03-change-text.jpg)

Swaps words on every page and adds paragraphs of its own. A `TreeWalker` visits each piece of text on the page one by one, so the words change while links and layout stay intact. Then a new `<p>` is inserted after every third paragraph of the page.

`manifest.json`
```json
{% include_relative assets/BE_examples/code/03-change-text/manifest.json %}
```

`content.js`
```js
{% include_relative assets/BE_examples/code/03-change-text/content.js %}
```

[Download 03-change-text.zip]({{ site.baseurl }}/tutorials/assets/BE_examples/download/03-change-text.zip)

*Try:* add your own pairs to `swaps`. Which single word, once swapped, most changes how you read a news site?

***

## Replacing images and media

To use our own files in a page, the extension has to share them: the `assets` folder is listed under `"web_accessible_resources"` in `manifest.json`, and `chrome.runtime.getURL()` turns a file name into an address the page can load. To use your own image, sound or video, replace the file in `assets` with one of the same name.

**04 Background image**

![The test page in front of a striped background image]({{ site.baseurl }}/tutorials/assets/BE_04-background-image.jpg)

Puts `assets/background.jpg` behind every page.

`manifest.json`
```json
{% include_relative assets/BE_examples/code/04-background-image/manifest.json %}
```

`content.js`
```js
{% include_relative assets/BE_examples/code/04-background-image/content.js %}
```

[Download 04-background-image.zip]({{ site.baseurl }}/tutorials/assets/BE_examples/download/04-background-image.zip)

*Try:* replace `background.jpg` with your own image.

**05 Change images**

![Every image on the test page replaced with the same picture]({{ site.baseurl }}/tutorials/assets/BE_05-change-images.jpg)

Replaces every image on the page with `assets/replacement.jpg`. Websites keep loading images while you scroll, so a `MutationObserver` runs the replacement again whenever the page changes.

`manifest.json`
```json
{% include_relative assets/BE_examples/code/05-change-images/manifest.json %}
```

`content.js`
```js
{% include_relative assets/BE_examples/code/05-change-images/content.js %}
```

[Download 05-change-images.zip]({{ site.baseurl }}/tutorials/assets/BE_examples/download/05-change-images.zip)

*Try:* open a news site and an online shop. On which kind of site does the replacement change the meaning of the page most?

**06 Change videos**

![A video on the test page replaced with a game-of-life animation]({{ site.baseurl }}/tutorials/assets/BE_06-change-videos.jpg)

Replaces video files and YouTube embeds. A `<video>` is a file the page plays itself; a YouTube embed is an `<iframe>`, a window onto a page from youtube.com, so we only need to change its address.

`manifest.json`
```json
{% include_relative assets/BE_examples/code/06-change-videos/manifest.json %}
```

`content.js`
```js
{% include_relative assets/BE_examples/code/06-change-videos/content.js %}
```

[Download 06-change-videos.zip]({{ site.baseurl }}/tutorials/assets/BE_examples/download/06-change-videos.zip)

*Try:* change `youtubeId` to another video.

**07 Sound on hover**

Plays `assets/sound.mp3` whenever the mouse moves over an image. Browsers block sound until you have clicked on a page once, so click somewhere first.

`manifest.json`
```json
{% include_relative assets/BE_examples/code/07-sound-on-hover/manifest.json %}
```

`content.js`
```js
{% include_relative assets/BE_examples/code/07-sound-on-hover/content.js %}
```

[Download 07-sound-on-hover.zip]({{ site.baseurl }}/tutorials/assets/BE_examples/download/07-sound-on-hover.zip)

*Try:* switch to the online mp3 in the comment, or change `sound.playbackRate`.

**08 Add images**

![Round coloured images scattered over the test page]({{ site.baseurl }}/tutorials/assets/BE_08-add-images.jpg)

Instead of changing what is there, this one adds: 20 images at random positions, on top of everything.

`manifest.json`
```json
{% include_relative assets/BE_examples/code/08-add-images/manifest.json %}
```

`content.js`
```js
{% include_relative assets/BE_examples/code/08-add-images/content.js %}
```

[Download 08-add-images.zip]({{ site.baseurl }}/tutorials/assets/BE_examples/download/08-add-images.zip)

*Try:* add your own images to the `assets` folder and to the list.

***

## One website only

**09 Instagram alt text**

![Instagram posts with their alt text written over the images]({{ site.baseurl }}/tutorials/assets/BE_09-instagram-alt-text.jpg)

This extension only runs on instagram.com, set by `"matches"` in `manifest.json`. Every image on Instagram carries an alt text, a description meant for screen readers, and many are written automatically by Instagram's image recognition. The extension writes that hidden description on top of each image.

`manifest.json`
```json
{% include_relative assets/BE_examples/code/09-instagram-alt-text/manifest.json %}
```

`content.js`
```js
{% include_relative assets/BE_examples/code/09-instagram-alt-text/content.js %}
```

`style.css`
```css
{% include_relative assets/BE_examples/code/09-instagram-alt-text/style.css %}
```

[Download 09-instagram-alt-text.zip]({{ site.baseurl }}/tutorials/assets/BE_examples/download/09-instagram-alt-text.zip)

*Try:* scroll through your feed and read only the labels. What does Instagram see in the images, and what does it leave out?

***

## Click to play

**10 Music video**

![The test page during the music video, with headlines replaced by single words]({{ site.baseurl }}/tutorials/assets/BE_10-music-video.jpg)

Inspired by [Discernment.crx](https://negativland.com/discernment-crx) by Dina Kelberman (2020, music by Negativland). This extension does nothing until you click its icon in the toolbar (pin it in the puzzle-piece menu first). Then it plays a song and changes the page on every beat. A background script waits for the click and loads `music-video.js` into the page. Click again to stop.

`manifest.json`
```json
{% include_relative assets/BE_examples/code/10-music-video/manifest.json %}
```

`background.js`
```js
{% include_relative assets/BE_examples/code/10-music-video/background.js %}
```

`music-video.js`
```js
{% include_relative assets/BE_examples/code/10-music-video/music-video.js %}
```

[Download 10-music-video.zip]({{ site.baseurl }}/tutorials/assets/BE_examples/download/10-music-video.zip)

*Try:* replace `song.mp3` with your own song, set its `BPM`, and write a new effect for the score.

***

## Other browsers

This tutorial uses Chrome, but the same extension format, called WebExtensions, works in most desktop browsers.

**Browsers built on Chromium** (Microsoft Edge, Brave, Opera, Vivaldi, Arc) use the same engine as Chrome. The example folders load in them without any change: open their extensions page (for example `edge://extensions` or `brave://extensions`), turn on developer mode and load the folder.

**Firefox** uses the same system with a few small differences. Examples 01 to 09 work as they are. For a version that runs in both browsers, the manifest needs at most three additions:

```json
"background": {
  "service_worker": "background.js",
  "scripts": ["background.js"]
},
"browser_specific_settings": {
  "gecko": {
    "id": "music-video@example.com",
    "data_collection_permissions": { "required": ["none"] }
  }
}
```

- `background`: Chrome runs the background script as a *service worker*, Firefox as a script. Listing both lets each browser pick its own. This is only needed for extensions with a background script, like example 10.
- `id`: a name for the extension in the form of an email address. Firefox needs it to publish; it doesn't have to be a real address.
- `data_collection_permissions`: Firefox asks every new extension to declare whether it collects personal data. Ours don't, so: `"none"`.

To test in Firefox, open `about:debugging`, click **This Firefox**, then **Load Temporary Add-on** and choose the `manifest.json`. Unlike in Chrome, the extension is removed when Firefox restarts. To install it permanently, it has to be signed by Mozilla on [addons.mozilla.org](https://addons.mozilla.org/developers/), which can also be done without listing it publicly.

**Safari** (Mac, iPhone, iPad) supports the same kind of extensions, but only packaged inside an app. Apple's Xcode software converts an extension into an app, and distributing it on the App Store requires a paid Apple Developer membership.

**On phones**, Chrome doesn't support extensions, neither on Android nor on iPhone. Firefox for Android does, Edge for Android offers a short curated list, and Safari on iPhone runs extensions that come inside apps.

***

## Publishing to the Chrome Web Store

Loading an unpacked folder is enough to work on an extension and to show it in class. To let anyone install it with one click, it has to go through the [Chrome Web Store](https://chromewebstore.google.com/).

1. **Register as a developer.** Open the [Chrome Developer Dashboard](https://chrome.google.com/webstore/devconsole), accept the developer agreement and pay the one-time registration fee of US$5. The email address can't be changed later, so it's worth using one made for this purpose. A new account can publish up to two extensions; more can be requested in the dashboard.
2. **Prepare the package.** Raise the `version` number in `manifest.json` for every new upload. Zip the *contents* of the extension folder, so that `manifest.json` sits at the top level of the zip, not inside a subfolder. All code has to be inside the package: an extension may load images or sounds from the web, but not scripts.
3. **Upload.** In the dashboard, click **Add new item** and choose the zip.
4. **Fill in the listing.** The **Store Listing** tab asks for a description, an icon, screenshots and a category. The **Privacy** tab asks for the extension's *single purpose*, a reason for each permission it uses, and whether it collects user data.
5. **Choose the visibility.** **Public** extensions can be found by searching the store. **Unlisted** ones can only be installed by people who have the link, which suits student projects or work shown in an exhibition. **Private** ones are limited to chosen testers.
6. **Submit for review.** Google checks every extension before publishing it. Extensions that run on every website (`"<all_urls>"`, as in examples 01 to 08) get a closer look and can take longer than those limited to one site (example 09) or to a click (example 10, which uses `activeTab`).

The store's rules apply to art as well. Ben Grosser's Instagram Demetricator and AdNauseam (see below) were both removed from the Chrome Web Store, and both kept circulating as downloads and in Firefox. An extension doesn't need the store to exist: the download links on this page work the same way.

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
- Publishing in the Chrome Web Store: [developer.chrome.com/docs/webstore/publish](https://developer.chrome.com/docs/webstore/publish)
- Building a cross-browser extension (Firefox): [developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/Build_a_cross_browser_extension](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/Build_a_cross_browser_extension)
- Dina Kelberman, *Discernment.crx*: [negativland.com/discernment-crx](https://negativland.com/discernment-crx)

</div>

<div class="lang-de" markdown="1">

## Überblick

Eine Browser-Extension ist ein kleines Programm, das zwischen euch und jeder Website sitzt, die ihr besucht. Sie kann eine Seite lesen, verändern, ergänzen oder Teile davon verstecken, bevor ihr sie seht. Werbeblocker, Übersetzungshilfen und Passwortmanager sind Extensions, ebenso Kunstwerke, die das Web umschreiben, wie Dina Kelbermans *Discernment.crx* (2020).

Dieses Tutorial führt durch zehn Beispiele. Jedes ist ein Ordner mit zwei oder drei Dateien: einer `manifest.json`, die Chrome sagt, was die Extension ist und wo sie läuft, und einem Script oder Stylesheet, das Chrome der Seite hinzufügt.

Am Ende des Tutorials könnt ihr:

- eine eigene Extension in Chrome laden und aktualisieren
- Farben, Bilder, Videos und Sounds jeder Webseite verändern
- eine Extension bauen, die nur auf einer bestimmten Website läuft
- Veränderungen per Klick auslösen und im Takt der Musik ablaufen lassen

## Software und Tools

- [Google Chrome](https://www.google.com/chrome/) (andere Chromium-Browser wie Brave oder Edge funktionieren genauso)
- Ein Code-Editor, zum Beispiel [Visual Studio Code](https://code.visualstudio.com/)

## Bevor ihr beginnt

Ladet die Beispiele herunter: [all-examples.zip]({{ site.baseurl }}/tutorials/assets/BE_examples/download/all-examples.zip). Entpackt die Datei.

![Die Extensions-Seite in Chrome]({{ site.baseurl }}/tutorials/assets/BE_chrome_extensions.jpg)

So ladet ihr ein Beispiel in Chrome:

1. Gebt `chrome://extensions` in die Adressleiste ein.
2. Schaltet **Developer mode** ein (oben rechts).
3. Klickt auf **Load unpacked** und wählt einen Beispielordner, zum Beispiel `02-background-rotate`.
4. Öffnet eine beliebige Webseite oder ladet sie neu.

Wenn ihr eine Datei ändert, klickt auf den Neu-laden-Pfeil auf der Karte der Extension in `chrome://extensions` und ladet dann die Seite neu. Schaltet eine Extension mit ihrem Schalter aus, bevor ihr die nächste ausprobiert.

Der Download enthält außerdem einen Ordner `test-page`. Manche Websites blockieren fremde Bilder und Sounds, die Testseite funktioniert aber immer. Klickt dafür bei der Extension auf **Details**, schaltet **Allow access to file URLs** ein und öffnet `test-page/index.html` in Chrome.

***

## Die Seite verändern

Die einfachsten Extensions fügen jeder Seite ein Stylesheet oder ein Script hinzu. Wo sie laufen, legt `"matches"` in der `manifest.json` fest: `"<all_urls>"` bedeutet jede Website.

**01 Background**

![Die Testseite mit rotem Hintergrund]({{ site.baseurl }}/tutorials/assets/BE_01-background.jpg)

Eine Extension nur aus CSS: Sie färbt den Hintergrund jeder Seite rot.

`manifest.json`
```json
{% include_relative assets/BE_examples/code/01-background/manifest.json %}
```

`style.css`
```css
{% include_relative assets/BE_examples/code/01-background/style.css %}
```

[Download 01-background.zip]({{ site.baseurl }}/tutorials/assets/BE_examples/download/01-background.zip)

*Probiert aus:* Entfernt die Kommentarzeichen am Ende von `style.css`. Welche Websites fallen auseinander, und welche halten zusammen?

**02 Background and rotate**

![Die Testseite auf dem Kopf, auf gelbem Hintergrund]({{ site.baseurl }}/tutorials/assets/BE_02-background-rotate.jpg)

Dieselbe Idee in JavaScript, mit dem sich Dinge in der Zeit abspielen lassen: Die Seite dreht sich innerhalb von drei Sekunden auf den Kopf.

`manifest.json`
```json
{% include_relative assets/BE_examples/code/02-background-rotate/manifest.json %}
```

`content.js`
```js
{% include_relative assets/BE_examples/code/02-background-rotate/content.js %}
```

[Download 02-background-rotate.zip]({{ site.baseurl }}/tutorials/assets/BE_examples/download/02-background-rotate.zip)

*Probiert aus:* Ersetzt die Drehung durch eine der anderen Transformationen, die am Ende des Scripts aufgelistet sind.

**03 Change text**

![Die Testseite mit ausgetauschten Wörtern und einem hinzugefügten Absatz in Magenta]({{ site.baseurl }}/tutorials/assets/BE_03-change-text.jpg)

Tauscht Wörter auf jeder Seite aus und fügt eigene Absätze hinzu. Ein `TreeWalker` besucht jedes Textstück der Seite einzeln, sodass sich die Wörter ändern, Links und Layout aber erhalten bleiben. Danach wird nach jedem dritten Absatz der Seite ein neues `<p>` eingefügt.

`manifest.json`
```json
{% include_relative assets/BE_examples/code/03-change-text/manifest.json %}
```

`content.js`
```js
{% include_relative assets/BE_examples/code/03-change-text/content.js %}
```

[Download 03-change-text.zip]({{ site.baseurl }}/tutorials/assets/BE_examples/download/03-change-text.zip)

*Probiert aus:* Ergänzt eigene Paare in `swaps`. Welches einzelne Wort verändert, einmal ausgetauscht, am stärksten, wie ihr eine Nachrichtenseite lest?

***

## Bilder und Medien ersetzen

Damit eine Seite unsere eigenen Dateien verwenden kann, muss die Extension sie freigeben: Der Ordner `assets` steht unter `"web_accessible_resources"` in der `manifest.json`, und `chrome.runtime.getURL()` macht aus einem Dateinamen eine Adresse, die die Seite laden kann. Um ein eigenes Bild, einen Sound oder ein Video zu verwenden, ersetzt die Datei in `assets` durch eine mit demselben Namen.

**04 Background image**

![Die Testseite vor einem gestreiften Hintergrundbild]({{ site.baseurl }}/tutorials/assets/BE_04-background-image.jpg)

Legt `assets/background.jpg` hinter jede Seite.

`manifest.json`
```json
{% include_relative assets/BE_examples/code/04-background-image/manifest.json %}
```

`content.js`
```js
{% include_relative assets/BE_examples/code/04-background-image/content.js %}
```

[Download 04-background-image.zip]({{ site.baseurl }}/tutorials/assets/BE_examples/download/04-background-image.zip)

*Probiert aus:* Ersetzt `background.jpg` durch ein eigenes Bild.

**05 Change images**

![Alle Bilder der Testseite durch dasselbe Bild ersetzt]({{ site.baseurl }}/tutorials/assets/BE_05-change-images.jpg)

Ersetzt jedes Bild auf der Seite durch `assets/replacement.jpg`. Websites laden beim Scrollen laufend neue Bilder nach, deshalb führt ein `MutationObserver` den Austausch jedes Mal erneut aus, wenn sich die Seite verändert.

`manifest.json`
```json
{% include_relative assets/BE_examples/code/05-change-images/manifest.json %}
```

`content.js`
```js
{% include_relative assets/BE_examples/code/05-change-images/content.js %}
```

[Download 05-change-images.zip]({{ site.baseurl }}/tutorials/assets/BE_examples/download/05-change-images.zip)

*Probiert aus:* Öffnet eine Nachrichtenseite und einen Onlineshop. Auf welcher Art von Seite verändert der Austausch die Bedeutung am stärksten?

**06 Change videos**

![Ein Video auf der Testseite, ersetzt durch eine Game-of-Life-Animation]({{ site.baseurl }}/tutorials/assets/BE_06-change-videos.jpg)

Ersetzt Videodateien und YouTube-Embeds. Ein `<video>` ist eine Datei, die die Seite selbst abspielt; ein YouTube-Embed ist ein `<iframe>`, ein Fenster auf eine Seite von youtube.com. Wir müssen also nur seine Adresse ändern.

`manifest.json`
```json
{% include_relative assets/BE_examples/code/06-change-videos/manifest.json %}
```

`content.js`
```js
{% include_relative assets/BE_examples/code/06-change-videos/content.js %}
```

[Download 06-change-videos.zip]({{ site.baseurl }}/tutorials/assets/BE_examples/download/06-change-videos.zip)

*Probiert aus:* Ändert `youtubeId` zu einem anderen Video.

**07 Sound on hover**

Spielt `assets/sound.mp3` ab, sobald die Maus über ein Bild fährt. Browser blockieren Sound, bis ihr einmal auf die Seite geklickt habt, also klickt zuerst irgendwo hin.

`manifest.json`
```json
{% include_relative assets/BE_examples/code/07-sound-on-hover/manifest.json %}
```

`content.js`
```js
{% include_relative assets/BE_examples/code/07-sound-on-hover/content.js %}
```

[Download 07-sound-on-hover.zip]({{ site.baseurl }}/tutorials/assets/BE_examples/download/07-sound-on-hover.zip)

*Probiert aus:* Wechselt zur Online-mp3 aus dem Kommentar oder ändert `sound.playbackRate`.

**08 Add images**

![Runde farbige Bilder, über die Testseite verstreut]({{ site.baseurl }}/tutorials/assets/BE_08-add-images.jpg)

Statt Vorhandenes zu verändern, fügt diese Extension etwas hinzu: 20 Bilder an zufälligen Positionen, über allem anderen.

`manifest.json`
```json
{% include_relative assets/BE_examples/code/08-add-images/manifest.json %}
```

`content.js`
```js
{% include_relative assets/BE_examples/code/08-add-images/content.js %}
```

[Download 08-add-images.zip]({{ site.baseurl }}/tutorials/assets/BE_examples/download/08-add-images.zip)

*Probiert aus:* Legt eigene Bilder in den Ordner `assets` und fügt sie der Liste hinzu.

***

## Nur eine Website

**09 Instagram alt text**

![Instagram-Posts mit ihrem Alt-Text über den Bildern]({{ site.baseurl }}/tutorials/assets/BE_09-instagram-alt-text.jpg)

Diese Extension läuft nur auf instagram.com, festgelegt durch `"matches"` in der `manifest.json`. Jedes Bild auf Instagram trägt einen Alt-Text, eine Beschreibung für Screenreader, und viele davon schreibt Instagrams Bilderkennung automatisch. Die Extension schreibt diese verborgene Beschreibung über jedes Bild.

`manifest.json`
```json
{% include_relative assets/BE_examples/code/09-instagram-alt-text/manifest.json %}
```

`content.js`
```js
{% include_relative assets/BE_examples/code/09-instagram-alt-text/content.js %}
```

`style.css`
```css
{% include_relative assets/BE_examples/code/09-instagram-alt-text/style.css %}
```

[Download 09-instagram-alt-text.zip]({{ site.baseurl }}/tutorials/assets/BE_examples/download/09-instagram-alt-text.zip)

*Probiert aus:* Scrollt durch euren Feed und lest nur die Beschriftungen. Was sieht Instagram in den Bildern, und was lässt es weg?

***

## Klick zum Abspielen

**10 Music video**

![Die Testseite während des Musikvideos, Überschriften durch einzelne Wörter ersetzt]({{ site.baseurl }}/tutorials/assets/BE_10-music-video.jpg)

Inspiriert von [Discernment.crx](https://negativland.com/discernment-crx) von Dina Kelberman (2020, Musik von Negativland). Diese Extension tut nichts, bis ihr auf ihr Symbol in der Symbolleiste klickt (heftet sie vorher im Puzzle-Menü an). Dann spielt sie einen Song ab und verändert die Seite auf jedem Beat. Ein Background-Script wartet auf den Klick und lädt `music-video.js` in die Seite. Ein weiterer Klick stoppt das Video.

`manifest.json`
```json
{% include_relative assets/BE_examples/code/10-music-video/manifest.json %}
```

`background.js`
```js
{% include_relative assets/BE_examples/code/10-music-video/background.js %}
```

`music-video.js`
```js
{% include_relative assets/BE_examples/code/10-music-video/music-video.js %}
```

[Download 10-music-video.zip]({{ site.baseurl }}/tutorials/assets/BE_examples/download/10-music-video.zip)

*Probiert aus:* Ersetzt `song.mp3` durch einen eigenen Song, stellt sein `BPM` ein und schreibt einen neuen Effekt für die Partitur (`score`).

***

## Andere Browser

Dieses Tutorial verwendet Chrome, aber dasselbe Extension-Format, WebExtensions genannt, funktioniert in den meisten Desktop-Browsern.

**Browser auf Chromium-Basis** (Microsoft Edge, Brave, Opera, Vivaldi, Arc) nutzen dieselbe Engine wie Chrome. Die Beispielordner laufen dort ohne Änderung: Öffnet ihre Extensions-Seite (zum Beispiel `edge://extensions` oder `brave://extensions`), schaltet den Entwicklermodus ein und ladet den Ordner.

**Firefox** nutzt dasselbe System mit wenigen kleinen Unterschieden. Die Beispiele 01 bis 09 funktionieren so, wie sie sind. Für eine Version, die in beiden Browsern läuft, braucht die Manifest-Datei höchstens drei Ergänzungen:

```json
"background": {
  "service_worker": "background.js",
  "scripts": ["background.js"]
},
"browser_specific_settings": {
  "gecko": {
    "id": "music-video@example.com",
    "data_collection_permissions": { "required": ["none"] }
  }
}
```

- `background`: Chrome führt das Background-Script als *Service Worker* aus, Firefox als Script. Stehen beide da, nimmt jeder Browser seine Variante. Das braucht es nur bei Extensions mit Background-Script, wie Beispiel 10.
- `id`: ein Name für die Extension in Form einer E-Mail-Adresse. Firefox braucht ihn zum Veröffentlichen; die Adresse muss nicht existieren.
- `data_collection_permissions`: Firefox verlangt von jeder neuen Extension die Angabe, ob sie persönliche Daten sammelt. Unsere tun das nicht, also: `"none"`.

Zum Testen in Firefox öffnet ihr `about:debugging`, klickt auf **This Firefox**, dann auf **Load Temporary Add-on** und wählt die `manifest.json`. Anders als in Chrome wird die Extension beim Neustart von Firefox entfernt. Für eine dauerhafte Installation muss Mozilla sie auf [addons.mozilla.org](https://addons.mozilla.org/developers/) signieren, was auch ohne öffentlichen Eintrag möglich ist.

**Safari** (Mac, iPhone, iPad) unterstützt dieselbe Art von Extensions, aber nur verpackt in einer App. Apples Software Xcode wandelt eine Extension in eine App um; für den Vertrieb im App Store braucht es eine kostenpflichtige Apple-Developer-Mitgliedschaft.

**Auf dem Smartphone** unterstützt Chrome keine Extensions, weder auf Android noch auf dem iPhone. Firefox für Android kann es, Edge für Android bietet eine kurze, kuratierte Auswahl, und Safari auf dem iPhone führt Extensions aus, die in Apps mitkommen.

***

## Im Chrome Web Store veröffentlichen

Einen entpackten Ordner zu laden reicht, um an einer Extension zu arbeiten und sie im Unterricht zu zeigen. Damit alle sie mit einem Klick installieren können, muss sie über den [Chrome Web Store](https://chromewebstore.google.com/) gehen.

1. **Als Entwickler:in registrieren.** Öffnet das [Chrome Developer Dashboard](https://chrome.google.com/webstore/devconsole), akzeptiert die Entwicklervereinbarung und bezahlt die einmalige Registrierungsgebühr von 5 US-Dollar. Die E-Mail-Adresse lässt sich später nicht ändern, deshalb lohnt sich eine eigens dafür angelegte Adresse. Ein neues Konto kann bis zu zwei Extensions veröffentlichen; mehr lassen sich im Dashboard beantragen.
2. **Das Paket vorbereiten.** Erhöht bei jedem neuen Upload die `version` in der `manifest.json`. Zippt den *Inhalt* des Extension-Ordners, sodass die `manifest.json` auf der obersten Ebene des Zip liegt und nicht in einem Unterordner. Der gesamte Code muss im Paket enthalten sein: Eine Extension darf Bilder oder Sounds aus dem Web laden, aber keine Scripts.
3. **Hochladen.** Klickt im Dashboard auf **Add new item** und wählt das Zip.
4. **Den Eintrag ausfüllen.** Der Tab **Store Listing** verlangt eine Beschreibung, ein Icon, Screenshots und eine Kategorie. Der Tab **Privacy** fragt nach dem *Single Purpose*, dem einen Zweck der Extension, nach einer Begründung für jede verwendete Berechtigung und danach, ob sie Nutzerdaten sammelt.
5. **Die Sichtbarkeit wählen.** **Public** Extensions lassen sich über die Suche im Store finden. **Unlisted** Extensions können nur Personen mit dem Link installieren, was gut zu studentischen Projekten oder Arbeiten in einer Ausstellung passt. **Private** Extensions sind auf ausgewählte Tester:innen beschränkt.
6. **Zur Prüfung einreichen.** Google prüft jede Extension vor der Veröffentlichung. Extensions, die auf jeder Website laufen (`"<all_urls>"`, wie in den Beispielen 01 bis 08), werden genauer geprüft und brauchen unter Umständen länger als solche, die auf eine Website (Beispiel 09) oder auf einen Klick (Beispiel 10, das `activeTab` verwendet) beschränkt sind.

Die Regeln des Stores gelten auch für Kunst. Ben Grossers Instagram Demetricator und AdNauseam (siehe unten) wurden beide aus dem Chrome Web Store entfernt und zirkulierten weiter als Download und in Firefox. Eine Extension braucht den Store nicht, um zu existieren: Die Download-Links auf dieser Seite funktionieren genauso.

***

## Browser-Extensions als künstlerisches Medium

Seit den frühen 2010er-Jahren nutzen Künstler:innen Browser-Extensions, um direkt dort zu arbeiten, wo wir unsere Bildschirmzeit verbringen. Eine Extension braucht keine Galerie und keine eigene Website: Sie reist mit den Betrachter:innen und macht jede Seite, jeden Feed und jede Suche zu Material. Die folgenden Arbeiten sind danach gruppiert, was sie mit dem Browser tun.

## Die Seite umschreiben

### Rafaël Rozendaal, *Abstract Browsing*, 2014

Abstract Browsing verwandelt jede Website in eine Komposition aus flachen Farbflächen, eine für jedes Element der Seite, deren Farben alle paar Sekunden wechseln. Links bleiben aktiv, man kann also weitersurfen, durch ein Internet, das auf sein Layout reduziert ist. Code von Reinier Feijen.

Mehr Infos: [abstractbrowsing.net](https://www.abstractbrowsing.net/)

### Dina Kelberman, *Discernment.crx*, 2020

Ein Musikvideo in Form einer Extension, zum Song „Discernment“ von Negativland. Einmal gestartet, manipuliert es die gerade geöffnete Website im Takt der Musik und macht Nachrichtenseiten, Shops und Enzyklopädien zum Bildmaterial des Videos.

Mehr Infos: [dinakelberman.com/#discernment](https://dinakelberman.com/#discernment)

### Natalia Vish, *Reveal hidden 1.0*, 2017

Eine Chrome-Extension, die die Grenzen zwischen Webseiten auflöst. Sie wurde nie im Chrome Web Store veröffentlicht und ist als Video dokumentiert.

Mehr Infos: [vimeo.com/219208503](https://vimeo.com/219208503)

### Miklos Pataky and Carl Jamilkowski, *NonAd Block*

Ein umgekehrter Werbeblocker: Er versteckt alle Inhalte, die *keine* Werbung sind, und zeigt das Web so, wie Werbetreibende es gerne gesehen hätten.

Mehr Infos: [chromewebstore.google.com/detail/nonad-block](https://chromewebstore.google.com/detail/nonad-block/mjdphmpknkepficogfmnfhabmlngggip)

## Der Browser als Ausstellungsraum

### The Bad Vibes Club (Sam Mercer and Matthew de Kersaint Giraudeau), *Interruptions*, 2016

Im Auftrag von Field Broadcast schleust Interruptions Pop-up-Kunstwerke in das alltägliche Surfen ein. Welche Arbeiten erscheinen, hängt von der Tageszeit und den besuchten Websites ab; sie unterbrechen, ohne zu blockieren.

Mehr Infos: [wro2017.wrocenter.pl/en/works/interruptions](https://wro2017.wrocenter.pl/en/works/interruptions/)

### arebyte, *Real-Time Constraints*, 2020

Eine Ausstellung, die vollständig als Browser-Plug-in stattfindet, kuratiert von Rebecca Edwards mit Luba Elliot, mit Arbeiten von Gretchen Andrew, Sofia Crespo X Dark Fractures, DISNOVATION, Jake Elwes, Ben Grosser, Libby Heaney und Joel Simon. Die Arbeiten erscheinen als Pop-ups, verteilt über einen typischen Arbeitstag, für alle Betrachter:innen weltweit zur selben Zeit.

Mehr Infos: [arebyte.com/real-time-constraints](https://www.arebyte.com/real-time-constraints)

### KUNSTSURFER, *Kunstsurfer*, 2021

Ein Werbeblocker, der die Fläche nicht leer lässt: Er findet Werbeflächen auf Websites und füllt sie mit Kunstwerken, kuratiert als wechselndes Programm von Online-Ausstellungen.

Mehr Infos: [kunstsurfer.org](https://kunstsurfer.org/)

### Eugene Yiu Nam Cheung (founding editor), *The Decolonial Hacker*, 2020

Eine Extension, die die Websites von Kulturinstitutionen „hackt“. Besucht man eine von ihnen, löst sich die Seite auf und gibt einen Auftragstext frei, der die Institution aus dekolonialer Perspektive untersucht: geraubte Objekte, Finanzierungsquellen, Arbeitsbedingungen.

Mehr Infos: [decolonialhacker.org](https://decolonialhacker.org/)

### Min Kim, *Ecological Strangers*, 2022

Eine „Anti-Produktivitäts“-Extension. Jede Stunde blockiert sie den Browser vollständig und ersetzt ihn durch Pop-ups und Klanglandschaften der namenlosen Arten, die in der Nähe der Nutzer:innen leben.

Mehr Infos: [mintothek.com/Ecological-Strangers-1](https://mintothek.com/Ecological-Strangers-1)

## Die Plattform verwirren

### Ben Grosser, *Go Rando*, 2017

Bei jedem Klick auf „Gefällt mir“ auf Facebook wählt Go Rando zufällig eine der sechs Reaktionen. Mit der Zeit wirkt das eigene Profil emotional ausgeglichen, und Facebook kann nicht mehr erkennen, welche Gefühle echt sind.

Mehr Infos: [bengrosser.com/projects/go-rando](https://bengrosser.com/projects/go-rando/)

### Ben Grosser, *Instagram Demetricator*, 2019

Versteckt alle Zahlen auf Instagram: Follower, Likes, Kommentare. Teil von Grossers Demetricator-Serie, die 2012 mit Facebook Demetricator begann. Die Chrome-Version wurde 2020 auf Betreiben von Instagram aus dem Web Store entfernt.

Mehr Infos: [bengrosser.com/projects/instagram-demetricator](https://bengrosser.com/projects/instagram-demetricator/)

### Ben Grosser, *Not For You*, 2020

Ein automatisiertes „Verwirrungssystem“, das selbstständig durch TikTok navigiert und Videos, Hashtags und Accounts anklickt, um den Empfehlungsalgorithmus in die Irre zu führen und sichtbar zu machen, was der For-You-Feed sonst verbirgt.

Mehr Infos: [bengrosser.com/projects/not-for-you](https://bengrosser.com/projects/not-for-you/)

### Daniel C. Howe, Helen Nissenbaum and Mushon Zer-Aviv, *AdNauseam*, 2014

Ein Werbeblocker, der zusätzlich jede Anzeige anklickt, unbemerkt im Hintergrund. Die Flut an Klicks macht das Tracking-Profil der Nutzer:innen wertlos: Privatsphäre durch Verschleierung. Google verbannte die Extension 2017 aus dem Chrome Web Store.

Mehr Infos: [adnauseam.io](https://adnauseam.io/)

### !Mediengruppe Bitnik, *Refuse To Be Human*, 2020

Gibt dem Browser die Identität eines Suchmaschinen-Bots (Yandex, in einer späteren Edition Baidu) und öffnet so den Zugang zum „grauen Web“: Inhalte, die Websites nur Bots zeigen, manchmal auch Seiten, die für Menschen hinter einer Paywall liegen.

Mehr Infos: [bitnik.org/refuse](https://wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww.bitnik.org/refuse)

### !Mediengruppe Bitnik with Gordan Savičić and Selena Savić, *1 ⭐ Review Tour Browser Extension*, 2024

Zeigt auf Google Maps nur die Ein-Stern-Bewertungen und macht jedes Wahrzeichen, Museum und Restaurant zu einer Tour der Beschwerden und damit die Macht von Bewertungssystemen sichtbar.

Mehr Infos: [bitnik.org/1srt-browser](https://wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww.bitnik.org/1srt-browser)

### Tega Brain, *Slop Evader*, 2025

Filtert Websuchen auf Inhalte, die vor dem 30. November 2022 veröffentlicht wurden, dem Tag, an dem ChatGPT öffentlich zugänglich wurde: eine einfache Form der Verweigerung gegenüber KI-generierten Inhalten.

Mehr Infos: [tegabrain.com/Slop-Evader](https://tegabrain.com/Slop-Evader)

## Der Browser schaut zurück

### Maya Man, *Glance Back*

Einmal am Tag, zu einem zufälligen Moment beim Öffnen eines neuen Tabs, macht Glance Back ein Foto von euch und fragt, woran ihr gerade denkt. Mit der Zeit entsteht ein privates Tagebuch der Stunden vor dem Bildschirm, gesehen von der Seite des Computers.

Mehr Infos: [glanceback.info](https://glanceback.info/)

### Jonas Lund, *Selfsurfing*, 2012

Eine Live-Kopie des Browsers des Künstlers: Die Extension zeigt Seite für Seite, was Lund gerade ansieht, in dem Moment, in dem es geschieht.

Mehr Infos: [jonaslund.com/works/selfsurfing](https://jonaslund.com/works/selfsurfing/)

## Kleine Gesten

Nicht jede Extension muss ein großes Werk sein. Diese kleinen eignen sich gut als Vorbild für ein erstes Projekt.

- Rob Dubbin, *My Stupid Friend*: ersetzt jedes Vorkommen von „ChatGPT“ durch „my stupid friend“. [chromewebstore.google.com/detail/my-stupid-friend](https://chromewebstore.google.com/detail/my-stupid-friend/bgdikpijpfecoamhikjhlaiheiijpinj)
- Jordan West, *News Feed Eradicator*: ersetzt den Feed auf Facebook, X, Reddit und anderen Plattformen durch ein Zitat. Kein Kunstwerk, aber ein viel genutztes Beispiel für eine Extension, die etwas wegnimmt statt hinzuzufügen. [github.com/jordwest/news-feed-eradicator](https://github.com/jordwest/news-feed-eradicator)
- *SFPC_Malware_Anthology.zip*, 2023: verspielte „Malware“ von Studierenden der School for Poetic Computation, darunter mehrere Chrome-Extensions, etwa ein Browser, in dem man Links per Schuss anklickt, oder Furbies, die jede Seite ohne HTTPS bedecken. [rhizome.org/editorial/2023/feb/07/sfpc_malware_anthologyzip](https://rhizome.org/editorial/2023/feb/07/sfpc_malware_anthologyzip/)

***

## Ressourcen

- Dokumentation zu Chrome-Extensions: [developer.chrome.com/docs/extensions](https://developer.chrome.com/docs/extensions)
- Content Scripts: [developer.chrome.com/docs/extensions/develop/concepts/content-scripts](https://developer.chrome.com/docs/extensions/develop/concepts/content-scripts)
- Veröffentlichen im Chrome Web Store: [developer.chrome.com/docs/webstore/publish](https://developer.chrome.com/docs/webstore/publish)
- Browserübergreifende Extensions (Firefox): [developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/Build_a_cross_browser_extension](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/Build_a_cross_browser_extension)
- Dina Kelberman, *Discernment.crx*: [negativland.com/discernment-crx](https://negativland.com/discernment-crx)

</div>


