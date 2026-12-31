const form = document.getElementById('grade-form');
const gradeInput = document.getElementById('grade');
const weightInput = document.getElementById('weight');
const listEl = document.getElementById('grade-list');
const avgEl = document.getElementById('average');
const clearBtn = document.getElementById('clear-btn');

let grades = JSON.parse(localStorage.getItem('grades') || '[]');

function saveAndRender() {
  localStorage.setItem('grades', JSON.stringify(grades));
  listEl.innerHTML = '';

  let weightedSum = 0;
  let totalWeight = 0;

  grades.forEach((item, index) => {
    weightedSum += item.grade * item.weight;
    totalWeight += item.weight;

    const li = document.createElement('li');
    li.innerHTML = `
      <span>Známka <strong>${item.grade}</strong> (váha ${item.weight})</span>
      <button type="button" aria-label="Odstranit">×</button>
    `;
    li.querySelector('button').addEventListener('click', () => {
      grades.splice(index, 1);
      saveAndRender();
    });
    listEl.appendChild(li);
  });

  avgEl.textContent = totalWeight > 0 ? (weightedSum / totalWeight).toFixed(2) : '—';
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const grade = parseFloat(gradeInput.value);
  const weight = parseFloat(weightInput.value);
  if (Number.isNaN(grade) || Number.isNaN(weight) || weight <= 0) return;

  grades.push({ grade, weight });
  gradeInput.value = '';
  weightInput.value = '';
  saveAndRender();
});

clearBtn.addEventListener('click', () => {
  grades = [];
  saveAndRender();
});

saveAndRender();
