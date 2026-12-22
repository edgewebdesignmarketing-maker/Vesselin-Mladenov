// Phone menu
const toggle = document.querySelector('.toggle');
const menu = document.getElementById('menu');
const setMenu = (open) => { toggle.setAttribute('aria-expanded', open); menu.classList.toggle('is-open', open); };
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.classList.contains('is-open')) { setMenu(false); toggle.focus(); }
});

// Mark today in the practice week, by Vienna time
const day = new Intl.DateTimeFormat('en-GB', { weekday: 'short', timeZone: 'Europe/Vienna' }).format(new Date());
const index = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].indexOf(day) + 1;
document.querySelector(`.week [data-day="${index}"]`)?.setAttribute('aria-current', 'date');

// The phone call bar appears once the hero button has scrolled away, and steps aside for the form
const callbar = document.querySelector('.callbar');
const heroCall = document.getElementById('hero-call');
const form = document.querySelector('.form');
const seen = new Map();
const watch = new IntersectionObserver((entries) => {
  entries.forEach((e) => seen.set(e.target, e.isIntersecting));
  callbar.classList.toggle('is-on', ![...seen.values()].some(Boolean));
});
[heroCall, form].filter(Boolean).forEach((el) => watch.observe(el));
if (!heroCall) callbar.classList.add('is-on');

// Enquiry form. Set data-endpoint on the form to the address that receives it.
if (form) {
  const status = form.querySelector('.status');
  const button = form.querySelector('[type="submit"]');
  const text = {
    name: 'Bitte schreiben Sie Ihren Namen.',
    tel: 'Bitte geben Sie eine Telefonnummer an, damit wir Sie zurückrufen können.',
    email: 'Diese Adresse ist unvollständig, zum Beispiel name@beispiel.at.',
    text: 'Bitte schreiben Sie kurz, worum es geht.',
    consent: 'Ohne Ihr Einverständnis dürfen wir die Anfrage nicht bearbeiten.',
  };
  const check = (el) => {
    const ok = el.checkValidity() && (el.type === 'checkbox' || !el.required || el.value.trim() !== '');
    el.setAttribute('aria-invalid', !ok);
    document.getElementById(`${el.id}-err`).textContent = ok ? '' : text[el.id];
    return ok;
  };
  const fields = Object.keys(text).map((id) => document.getElementById(id));
  fields.forEach((el) => el.addEventListener('input', () => { if (el.getAttribute('aria-invalid') === 'true') check(el); }));
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.textContent = '';
    const bad = fields.filter((el) => !check(el));
    if (bad.length) { bad[0].focus(); return; }
    if (!form.dataset.endpoint) {
      status.textContent = 'Das Formular ist noch nicht angeschlossen, es wurde nichts gesendet. Bitte rufen Sie an: 01 586 51 09.';
      return;
    }
    button.disabled = true;
    try {
      const res = await fetch(form.dataset.endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      status.textContent = 'Danke, Ihre Anfrage ist angekommen. Wir melden uns telefonisch.';
    } catch {
      status.textContent = 'Das hat nicht geklappt. Bitte rufen Sie an: 01 586 51 09.';
    } finally {
      button.disabled = false;
    }
  });
}
