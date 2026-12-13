---
layout: lesson
title: "Consultations"
title_de: "Sprechstunden"
course_id: bedbound
course_title: "Bedbound"
course_title_de: "Bedbound"
lesson_number: 99
published: true
---

{% assign consult_api = "https://script.google.com/macros/s/AKfycbwmTEmRZZK_GZB082mrJsJBVHfUuYbzhQAM-Ey8h8S0KcejFX_iKefy45zFlxac5gjH/exec" %}

<link rel="stylesheet" href="{{ site.baseurl }}/assets/css/mentoring.css">

<div class="lang-en" markdown="1">

## Consultation

Book a slot below to discuss your project for this course. Enter your name and email address and confirm. You will receive a confirmation by email.

### Available slots

<div class="mentoring-slots" data-lang="en" data-api="{{ consult_api }}"></div>

*Booked slots show your first name. Your surname and email address are stored in a private spreadsheet and are not shown on this page.*

</div>

<div class="lang-de" markdown="1">

## Sprechstunde

Bucht unten einen Termin, um euer Projekt für diesen Kurs zu besprechen. Tragt euren Namen und eure E-Mail-Adresse ein und bestätigt die Buchung. Ihr erhaltet eine Bestätigung per E-Mail.

### Freie Termine

<div class="mentoring-slots" data-lang="de" data-api="{{ consult_api }}"></div>

*Gebuchte Termine zeigen euren Vornamen. Nachname und E-Mail-Adresse werden in einer privaten Tabelle gespeichert und nicht auf dieser Seite angezeigt.*

</div>

<script src="{{ site.baseurl }}/assets/js/mentoring.js" defer></script>