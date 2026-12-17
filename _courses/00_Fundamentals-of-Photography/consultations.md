---
layout: lesson
title: "Consultations"
title_de: "Sprechstunden"
course_id: fundamentalsofphotography
course_title: "Fundamentals of Photography"
course_title_de: "Grundlagen der Fotografie"
lesson_number: 8
published: true
---

{% assign consult_api = "https://script.google.com/macros/s/AKfycbxAJaMUVpjGqRd5SUoOiVm7VA6QWdpD1UEnespHlcc06vkBYaedhJKm0FLKopNC7DoK/exec" %}
{% assign consult_tab = "Grundlagen-der-Fotografie" %}

<link rel="stylesheet" href="{{ site.baseurl }}/assets/css/mentoring.css">

<div class="lang-en" markdown="1">

## Consultations

Book a slot below to discuss your project for this course. Enter your name and email address and confirm. You will receive a confirmation by email.

If you can't make it, please let me know by replying to the confirmation email so the slot can be freed for someone else.

### Available slots

<div class="mentoring-slots" data-lang="en" data-api="{{ consult_api }}" data-tab="{{ consult_tab }}"></div>

*Booked slots show your first name. Your surname and email address are stored in a private spreadsheet and are not shown on this page.*

</div>

<div class="lang-de" markdown="1">

## Sprechstunden

Bucht unten einen Termin, um euer Projekt für diesen Kurs zu besprechen. Tragt euren Namen und eure E-Mail-Adresse ein und bestätigt die Buchung. Ihr erhaltet eine Bestätigung per E-Mail.

Falls ihr einen Termin nicht wahrnehmen könnt, antwortet bitte auf die Bestätigungs-E-Mail, damit der Termin für andere frei wird.

### Freie Termine

<div class="mentoring-slots" data-lang="de" data-api="{{ consult_api }}" data-tab="{{ consult_tab }}"></div>

*Gebuchte Termine zeigen euren Vornamen. Nachname und E-Mail-Adresse werden in einer privaten Tabelle gespeichert und nicht auf dieser Seite angezeigt.*

</div>

<script src="{{ site.baseurl }}/assets/js/consultation.js" defer></script>