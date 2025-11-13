const form = document.querySelector('form')
const heightInput = document.querySelector('#height');
const weightInput = document.querySelector('#weight');
const results = document.querySelector('#results');

form.addEventListener('submit', (e) => {
    e.preventDefault()
    const height = parseInt(document.querySelector('#height').value)
    const weight = parseInt(document.querySelector('#weight').value)

    const results = document.querySelector('#results')

     results.classList.remove('error');

    if (height === ''|| height < 0 || isNaN(height)) {
        showError('Please give a valid height (cm)');
        return;
    }

    if (weight === ''|| weight < 0 || isNaN(weight)) {
        showError('Please give a valid weight (kg)');
        return;
    }

    const bmi = (weight / ((height * height) / 10000)).toFixed(2);
    showBmiAnimated(bmi);
})

function showError(msg) {
  results.classList.add('error');
  results.innerHTML = `<div class="bmi-box"><div>${msg}</div></div>`;
}

function animateNumber(el, start, end, duration = 800) {
  const startTime = performance.now();
  function step(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // easeOutCubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = start + (end - start) * eased;
    el.textContent = current.toFixed(2);
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function showBmiAnimated(bmi) {
  // Build result HTML
  results.classList.remove('error');
  results.innerHTML = `
    <div class="bmi-box" aria-live="polite">
      <span class="bmi-value">0.00</span>
    </div>
    <div class="bmi-category" aria-hidden="true"></div>
  `;

const valueEl = results.querySelector('.bmi-value');
const catEl = results.querySelector('.bmi-category');

void valueEl.offsetWidth; // force reflow
valueEl.classList.add('pop');

animateNumber(valueEl, 0, bmi, 900);

setTimeout(() => {
    const category = getCategory(bmi);
    catEl.textContent = category.label;
    catEl.className = `bmi-category ${category.class}`;
    catEl.setAttribute('aria-hidden', 'false');
  }, 850);
}

function getCategory(bmi) {
  if (bmi < 18.6) {
    return { label: 'Underweight', class: 'cat-under' };
  } else if (bmi < 24.9) {
    return { label: 'Normal', class: 'cat-normal' };
  } else {
    return { label: 'Overweight', class: 'cat-over' };
  }
}