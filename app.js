const calculator = document.querySelector('#calculator');
const display = document.querySelector('.display');

let first = null;
let operat = null;
let enteringSecond = false;

function setDisplay(v) {
  display.textContent = v.toString();
}

function compute(a, b, o) {
  if (o === '+') return a + b;
  if (o === '-') return a - b;
  if (o === '*') return a * b;
  if (o === '/') return b === 0 ? 'Error' : a / b;
  return b;
}

setDisplay('0');

calculator.addEventListener('click', (e) => {
  const buttn = e.target.closest('.button');
  if (!buttn) return;
  const txt = buttn.innerText;

  if (buttn.classList.contains('number')) {
    if (display.textContent === '0' || display.textContent === 'Error' || (operat && !enteringSecond)) {
      setDisplay(txt);
      if (operat && !enteringSecond) enteringSecond = true;
    } else {
      setDisplay(display.textContent + txt);
    }
    return;
  }

  if (buttn.classList.contains('equals')) {
    if (operat && enteringSecond) {
      const result = compute(first, Number(display.textContent), operat);
      setDisplay(result);
      if (result === 'Error') {
        first = null;
        operat = null;
        enteringSecond = false;
      } else {
        first = Number(result);
        operat = null;
        enteringSecond = false;
      }
    }
    return;
  }

  if (buttn.classList.contains('operator')) {
    if (txt === 'C') {
      first = null;
      operat = null;
      enteringSecond = false;
      setDisplay('0');
      return;
    }
    if (operat && enteringSecond) {
      const result = compute(first, Number(display.textContent), operat);
      setDisplay(result);
      if (result === 'Error') {
        first = null;
        operat = null;
        enteringSecond = false;
        return;
      }
      first = Number(result);
      operat = txt;
      enteringSecond = false;
    } else {
      first = Number(display.textContent);
      operat = txt;
      enteringSecond = false;
    }
  }
});
