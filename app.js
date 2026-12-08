const select = document.querySelector('#scene-select');
const viewer = document.querySelector('#viewer');
const slider = document.querySelector('#position');
const modernSlider = document.querySelector('#modern-position');
const historicalUI = document.querySelector('#historical-ui');
const modernLabel = document.querySelector('#modern-year');
const earlier = document.querySelector('#image-earlier');
const later = document.querySelector('#image-later');
const modern = document.querySelector('#image-modern');
const title = document.querySelector('#scene-title');
const noteEarlier = document.querySelector('#note-earlier');
const noteLater = document.querySelector('#note-later');
const noteModern = document.querySelector('#note-modern');
const count = document.querySelector('#scene-count');
const previous = document.querySelector('#previous');
const next = document.querySelector('#next');

for (const [index, scene] of scenes.entries()) {
  select.add(new Option(scene.title, index));
}

function updateSlider() {
  const left = Number(slider.value);
  viewer.style.setProperty('--split', left + '%');
  viewer.querySelector('.year-earlier').hidden = left < 20;
  viewer.querySelector('.year-later').hidden = left > 80;
  slider.setAttribute('aria-valuetext', left + '% 1765, ' + (100 - left) + '% 1857');
}

function updateModernSlider() {
  const revealed = Number(modernSlider.value);
  viewer.style.setProperty('--reveal', revealed + '%');
  historicalUI.hidden = revealed === 100;
  modernSlider.setAttribute('aria-valuetext', revealed + '% ' + modernLabel.textContent);
}

function setScene(index) {
  const scene = scenes[index];
  const modernYear = scene.modernYear ?? 2026;
  select.value = index;
  earlier.src = 'images/' + encodeURIComponent(scene.file + ' 1765.jpg');
  later.src = 'images/' + encodeURIComponent(scene.file + ' 1857.jpg');
  modern.src = 'images/' + encodeURIComponent(scene.file + ' ' + modernYear + '.webp');
  modern.alt = modernYear + '. ' + scene.modern;
  modernLabel.textContent = modernYear;
  modernSlider.setAttribute('aria-label', 'Reveal ' + modernYear);
  earlier.alt = '1765. ' + scene.earlier;
  later.alt = '1857. ' + scene.later;
  title.textContent = scene.title;
  noteEarlier.textContent = scene.earlierNote;
  noteLater.textContent = scene.laterNote;
  noteModern.textContent = scene.modernNote;
  count.textContent = (index + 1) + ' of ' + scenes.length;
  slider.value = 50;
  modernSlider.value = 0;
  updateSlider();
  updateModernSlider();
}

function stepScene(direction) {
  setScene((Number(select.value) + direction + scenes.length) % scenes.length);
}

function moveDivider(event) {
  const bounds = slider.getBoundingClientRect();
  slider.value = Math.round((event.clientX - bounds.left) / bounds.width * 100);
  updateSlider();
}

slider.addEventListener('pointerdown', (event) => {
  if (!event.isPrimary || event.button !== 0) return;
  event.preventDefault();
  slider.focus({ preventScroll: true });
  slider.setPointerCapture(event.pointerId);
  moveDivider(event);
});
slider.addEventListener('pointermove', (event) => {
  if (slider.hasPointerCapture(event.pointerId)) moveDivider(event);
});
slider.addEventListener('pointerup', (event) => {
  if (slider.hasPointerCapture(event.pointerId)) moveDivider(event);
});
slider.addEventListener('keydown', (event) => {
  if (event.key !== 'Home' && event.key !== 'End') return;
  event.preventDefault();
  slider.value = event.key === 'Home' ? slider.min : slider.max;
  updateSlider();
});
slider.addEventListener('input', updateSlider);

let modernDrag;
modernSlider.addEventListener('pointerdown', (event) => {
  if (!event.isPrimary || event.button !== 0) return;
  event.preventDefault();
  modernSlider.focus({ preventScroll: true });
  modernSlider.setPointerCapture(event.pointerId);
  modernDrag = { y: event.clientY, value: Number(modernSlider.value) };
});

function moveModernDivider(event) {
  if (!modernSlider.hasPointerCapture(event.pointerId) || !modernDrag) return;
  const distance = event.clientY - modernDrag.y;
  const travel = viewer.clientHeight - modernSlider.offsetHeight;
  modernSlider.value = Math.round(modernDrag.value + distance / travel * 100);
  updateModernSlider();
}

modernSlider.addEventListener('pointermove', moveModernDivider);
modernSlider.addEventListener('pointerup', moveModernDivider);
modernSlider.addEventListener('lostpointercapture', () => { modernDrag = undefined; });
modernSlider.addEventListener('keydown', (event) => {
  switch (event.key) {
    case 'ArrowUp':
      modernSlider.stepDown();
      break;
    case 'ArrowDown':
      modernSlider.stepUp();
      break;
    case 'Home':
      modernSlider.value = modernSlider.min;
      break;
    case 'End':
      modernSlider.value = modernSlider.max;
      break;
    default:
      return;
  }
  event.preventDefault();
  updateModernSlider();
});
modernSlider.addEventListener('input', updateModernSlider);
select.addEventListener('change', () => setScene(Number(select.value)));
previous.addEventListener('click', () => stepScene(-1));
next.addEventListener('click', () => stepScene(1));

setScene(0);
