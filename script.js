// Simple calculator logic using getElementById for output
const num1El = document.getElementById('num1');
const num2El = document.getElementById('num2');
const opEl = document.getElementById('operation');
const resultEl = document.getElementById('result');
const calcBtn = document.getElementById('calculate');
const clearBtn = document.getElementById('clear');

function showResult(text) {
  resultEl.textContent = 'Result: ' + text;
}

function calculate() {
  const a = parseFloat(num1El.value);
  const b = parseFloat(num2El.value);
  const op = opEl.value;

  if (Number.isNaN(a) || Number.isNaN(b)) {
    showResult('Please enter valid numbers');
    return;
  }

  let out;
  switch (op) {
    case 'add':
      out = a + b;
      break;
    case 'subtract':
      out = a - b;
      break;
    case 'multiply':
      out = a * b;
      break;
    case 'divide':
      if (b === 0) {
        showResult('Error: Division by zero');
        return;
      }
      out = a / b;
      break;
    default:
      showResult('Unknown operation');
      return;
  }

  showResult(out);
}

calcBtn.addEventListener('click', calculate);

clearBtn.addEventListener('click', function () {
  const ok = confirm('Are you sure you want to clear all fields?');
  if (!ok) return;
  num1El.value = '';
  num2El.value = '';
  opEl.selectedIndex = 0;
  showResult('—');
});

// Allow Enter key to trigger calculation when focused on inputs
[num1El, num2El].forEach(el => {
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') calculate();
  });
});
