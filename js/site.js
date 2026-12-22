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

// The phone call bar appears once the hero button has scrolled away
const callbar = document.querySelector('.callbar');
new IntersectionObserver(([e]) => callbar.classList.toggle('is-on', !e.isIntersecting))
  .observe(document.getElementById('hero-call'));
