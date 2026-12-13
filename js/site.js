// Quillbrook Community Pantry (sample website).
// The page is complete without this file. It adds the small-screen menu,
// the "next opening" label, the donation text and form messages.

document.documentElement.classList.add('js');

// Small-screen menu
const menuBtn = document.querySelector('.menu-btn');
const nav = document.getElementById('site-nav');

function setMenu(open) {
  menuBtn.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('is-open', open);
}

menuBtn.hidden = false;
menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
nav.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuBtn.focus();
  }
});

// "Open now" / "Next opening" label, skipping the closure dates on the list
const shelves = document.querySelector('.shelves');

function isoDate(date) {
  const pad = n => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function at(date, time) {
  const [hours, minutes] = time.split(':').map(Number);
  return new Date(date.getFullYear(), date.getMonth(), date.getDate(), hours, minutes);
}

function findOpening(list, now) {
  const closed = (list.dataset.closed || '').split(' ');
  for (let offset = 0; offset < 28; offset++) {
    const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset);
    if (closed.includes(isoDate(date))) continue;
    for (const shelf of list.querySelectorAll('.shelf')) {
      if (Number(shelf.dataset.day) !== date.getDay()) continue;
      if (now < at(date, shelf.dataset.close)) {
        return { shelf, open: now >= at(date, shelf.dataset.open) };
      }
    }
  }
  return null;
}

const opening = findOpening(shelves, new Date());
if (opening) {
  const label = document.createElement('span');
  label.className = 'tag tag-status';
  label.textContent = opening.open ? shelves.dataset.labelOpen : shelves.dataset.labelNext;
  opening.shelf.querySelector('.board').append(' ', label);
}

// Hide the holiday notice once the pantry has reopened
const closure = document.querySelector('.closure');
closure.hidden = isoDate(new Date()) >= closure.dataset.until;

// Donation: say what the chosen amount buys
const donateForm = document.getElementById('donate-form');
donateForm.addEventListener('change', () => {
  document.getElementById('buys').textContent = donateForm.querySelector('[name="amount"]:checked').dataset.buys;
});

// Forms: put each error under its field and move focus to the first one
function showError(input) {
  const id = `${input.id}-error`;
  let error = document.getElementById(id);
  if (input.checkValidity()) {
    if (error) error.remove();
    input.removeAttribute('aria-invalid');
    input.removeAttribute('aria-describedby');
    return false;
  }
  if (!error) {
    error = document.createElement('p');
    error.id = id;
    error.className = 'error';
    input.after(error);
  }
  error.textContent = input.dataset.error;
  input.setAttribute('aria-invalid', 'true');
  input.setAttribute('aria-describedby', id);
  return true;
}

for (const form of document.querySelectorAll('form')) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    const status = form.querySelector('.form-status');
    const invalid = [...form.querySelectorAll('[required]')].filter(showError);
    status.textContent = invalid.length ? '' : status.dataset.message;
    if (invalid.length) invalid[0].focus();
  });
}
