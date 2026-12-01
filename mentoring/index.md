---
layout: default
title: "Mentoring"
title_de: "Mentoring"
description: "Book a one-to-one mentoring session"
description_de: "Bucht einen Einzeltermin für ein Mentoring-Gespräch"
permalink: /mentoring/
---

{% assign mentoring_api = "https://script.google.com/macros/s/AKfycbxt-jne9WtVKWa0B_W2_ehlGyU_iZPXo29I-5BeSMrlQHdqylO0hn0p4_vyrWtzq0Gv/exec" %}

<link rel="stylesheet" href="{{ site.baseurl }}/assets/css/mentoring.css">

<div class="lang-en" markdown="1">

## Mentoring

Mentoring sessions are one-to-one conversations mainly reserved to students who are doing their thesis with me as first or second supervisor. Other students can also book a slot to discuss projects, research and questions related to the courses. Choose a free slot below, enter your name and email address, and confirm. You will receive a confirmation by email.

If you can't make it, please let me know by replying to the confirmation email so the slot can be freed for someone else.

### Available slots

<div class="mentoring-slots" data-lang="en" data-api="{{ mentoring_api }}"></div>

*Booked slots show your first name. Your surname and email address are stored in a private spreadsheet and are not shown on this page.*

</div>

<div class="lang-de" markdown="1">

## Mentoring

Mentoring-Termine sind Einzelgespräche, die vor allem Studierenden vorbehalten sind, die ihre Abschlussarbeit bei mir als Erst- oder Zweitprüfer schreiben. Wählt unten einen freien Termin, tragt euren Namen und eure E-Mail-Adresse ein und bestätigt die Buchung. Ihr erhaltet eine Bestätigung per E-Mail.

Falls ihr einen Termin nicht wahrnehmen könnt, antwortet bitte auf die Bestätigungs-E-Mail, damit der Termin für andere frei wird.

### Freie Termine

<div class="mentoring-slots" data-lang="de" data-api="{{ mentoring_api }}"></div>

*Gebuchte Termine zeigen euren Vornamen. Nachname und E-Mail-Adresse werden in einer privaten Tabelle gespeichert und nicht auf dieser Seite angezeigt.*

</div>

<script src="{{ site.baseurl }}/assets/js/mentoring.js" defer></script>
