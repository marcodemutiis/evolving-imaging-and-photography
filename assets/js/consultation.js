/* Consultation slot booking — like mentoring.js, but reads the course tab from data-tab.
   Every element with class "mentoring-slots" gets the list, in its data-lang (en/de). */
(function () {
  var boxes = document.querySelectorAll('.mentoring-slots');
  if (!boxes.length) return;
  var API = boxes[0].getAttribute('data-api');
  var TAB = boxes[0].getAttribute('data-tab') || ''; // optional: which tab of the Sheet to use

  var T = {
    en: {
      loading: 'Loading available slots…',
      none: 'There are no upcoming slots at the moment. Please check back later.',
      loadError: 'The slots could not be loaded. Please reload the page.',
      booked: 'Booked',
      book: 'Book',
      name: 'Name',
      email: 'Email',
      topic: 'Topic (optional)',
      confirm: 'Confirm booking',
      cancel: 'Cancel',
      sending: 'Booking…',
      success: 'Done! Your slot is booked. You will receive a confirmation by email.',
      errors: {
        invalid: 'Please enter your name and a valid email address.',
        domain: 'Please use your university email address.',
        taken: 'Sorry, someone just booked this slot. Please choose another one.',
        limit: 'You already have an upcoming booking.',
        not_found: 'This slot is no longer available. The list has been refreshed.',
        busy: 'Too many requests at once. Please try again.',
        default: 'Something went wrong. Please try again.'
      },
      locale: 'en-GB'
    },
    de: {
      loading: 'Freie Termine werden geladen…',
      none: 'Zurzeit gibt es keine freien Termine. Schaut bitte später wieder vorbei.',
      loadError: 'Die Termine konnten nicht geladen werden. Bitte ladet die Seite neu.',
      booked: 'Gebucht',
      book: 'Buchen',
      name: 'Name',
      email: 'E-Mail',
      topic: 'Thema (optional)',
      confirm: 'Buchung bestätigen',
      cancel: 'Abbrechen',
      sending: 'Wird gebucht…',
      success: 'Fertig! Euer Termin ist gebucht. Ihr erhaltet eine Bestätigung per E-Mail.',
      errors: {
        invalid: 'Bitte gebt euren Namen und eine gültige E-Mail-Adresse ein.',
        domain: 'Bitte verwendet eure Hochschul-E-Mail-Adresse.',
        taken: 'Dieser Termin wurde gerade gebucht. Bitte wählt einen anderen.',
        limit: 'Ihr habt bereits einen anstehenden Termin gebucht.',
        not_found: 'Dieser Termin ist nicht mehr verfügbar. Die Liste wurde aktualisiert.',
        busy: 'Zu viele gleichzeitige Anfragen. Bitte versucht es noch einmal.',
        default: 'Etwas ist schiefgelaufen. Bitte versucht es noch einmal.'
      },
      locale: 'de-DE'
    }
  };

  var slots = null;
  var flash = null; // { text, ok } message shown above the list after a booking attempt

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function lang(box) {
    return box.getAttribute('data-lang') === 'de' ? 'de' : 'en';
  }

  function renderAll() {
    boxes.forEach(render);
  }

  function render(box) {
    var t = T[lang(box)];
    box.innerHTML = '';

    if (flash) box.appendChild(el('p', 'mentoring-msg ' + (flash.ok ? 'is-ok' : 'is-error'), flash.text[lang(box)]));
    if (slots === null) { box.appendChild(el('p', 'mentoring-note', t.loading)); return; }
    if (slots === 'error') { box.appendChild(el('p', 'mentoring-msg is-error', t.loadError)); return; }
    if (!slots.length) { box.appendChild(el('p', 'mentoring-note', t.none)); return; }

    var dayFmt = new Intl.DateTimeFormat(t.locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    var currentDate = null, list = null;

    slots.forEach(function (s) {
      if (s.date !== currentDate) {
        currentDate = s.date;
        var p = s.date.split('-');
        box.appendChild(el('h3', 'mentoring-day', dayFmt.format(new Date(+p[0], +p[1] - 1, +p[2]))));
        list = el('ul', 'mentoring-list');
        box.appendChild(list);
      }

      var li = el('li', 'mentoring-slot' + (s.booked ? ' is-booked' : ''));
      var row = el('div', 'mentoring-row');
      var info = el('span', 'mentoring-time', s.start + (s.end ? '–' + s.end : ''));
      row.appendChild(info);
      if (s.location) row.appendChild(el('span', 'mentoring-location', s.location));

      if (s.booked) {
        row.appendChild(el('span', 'mentoring-status', s.firstName || t.booked));
        li.appendChild(row);
      } else {
        var btn = el('button', 'mentoring-book', t.book);
        btn.type = 'button';
        row.appendChild(btn);
        li.appendChild(row);
        btn.addEventListener('click', function () {
          btn.hidden = true;
          li.appendChild(form(s, t, function () { btn.hidden = false; }));
          li.querySelector('input').focus();
        });
      }
      list.appendChild(li);
    });
  }

  function field(label, type, name, required) {
    var wrap = el('label', 'mentoring-field');
    wrap.appendChild(el('span', null, label));
    var input = el('input');
    input.type = type;
    input.name = name;
    input.required = !!required;
    input.maxLength = name === 'topic' ? 300 : 120;
    if (type === 'email') input.autocomplete = 'email';
    if (name === 'name') input.autocomplete = 'name';
    wrap.appendChild(input);
    return wrap;
  }

  function form(slot, t, onCancel) {
    var f = el('form', 'mentoring-form');
    f.appendChild(field(t.name, 'text', 'name', true));
    f.appendChild(field(t.email, 'email', 'email', true));
    f.appendChild(field(t.topic, 'text', 'topic', false));

    var actions = el('div', 'mentoring-actions');
    var submit = el('button', 'mentoring-submit', t.confirm);
    submit.type = 'submit';
    var cancel = el('button', 'mentoring-cancel', t.cancel);
    cancel.type = 'button';
    actions.appendChild(submit);
    actions.appendChild(cancel);
    f.appendChild(actions);

    cancel.addEventListener('click', function () { f.remove(); onCancel(); });

    f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      submit.disabled = true;
      submit.textContent = t.sending;
      var body = JSON.stringify({
        tab: TAB,
        id: slot.id,
        key: slot.key,
        name: f.elements.name.value,
        email: f.elements.email.value,
        topic: f.elements.topic.value
      });
      // text/plain keeps this a "simple" request, so the browser skips the CORS preflight Apps Script can't answer
      fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: body })
        .then(function (r) { return r.json(); })
        .then(function (res) {
          if (res.ok) {
            flash = { ok: true, text: { en: T.en.success, de: T.de.success } };
          } else {
            var k = res.error in T.en.errors ? res.error : 'default';
            flash = { ok: false, text: { en: T.en.errors[k], de: T.de.errors[k] } };
          }
        })
        .catch(function () {
          flash = { ok: false, text: { en: T.en.errors.default, de: T.de.errors.default } };
        })
        .then(load)
        .then(function () { boxes[0].scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    });
    return f;
  }

  function load() {
    return fetch(API + (TAB ? '?tab=' + encodeURIComponent(TAB) : ''))
      .then(function (r) { return r.json(); })
      .then(function (res) { slots = res.ok ? res.slots : 'error'; })
      .catch(function () { slots = 'error'; })
      .then(renderAll);
  }

  renderAll();
  load();
})();
