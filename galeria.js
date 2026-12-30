const gallery = document.querySelector('#przemiany');
const slides = Array.from(gallery.querySelectorAll('figure'));
const controls = document.querySelector('.gallery-nav');
const counter = controls.querySelector('.counter');
const description = controls.querySelector('[aria-live]');
let active = -1;

function updateCounter() {
  const index = Math.round(gallery.scrollLeft / gallery.clientWidth);
  if (!slides[index] || active === index) return;
  active = index;
  counter.textContent = `${index + 1} / ${slides.length}`;
  description.textContent = `Przemiana ${index + 1} z ${slides.length}. ${slides[index].querySelector('figcaption').innerText}`;
}

function showSlide(index) {
  const target = (index + slides.length) % slides.length;
  gallery.scrollTo({ left: target * gallery.clientWidth });
}

if (slides.length > 1) {
  controls.hidden = false;
  updateCounter();
  gallery.addEventListener('scroll', updateCounter, { passive: true });
  for (const button of controls.querySelectorAll('button')) {
    button.addEventListener('click', () => showSlide(active + Number(button.dataset.step)));
  }
  gallery.addEventListener('keydown', event => {
    const targets = { ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: slides.length - 1 };
    if (!Object.hasOwn(targets, event.key)) return;
    event.preventDefault();
    showSlide(targets[event.key]);
  });
}
