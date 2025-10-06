const OPS = {
  '+': (a, b) => a + b,
  '-': (a, b) => a - b,
  '*': (a, b) => a * b,
  '/': (a, b) => a / b,
};

let prevValue = null;       
let currentInput = '';      
let currentOp = null;       
let justEvaluated = false;   

const calculator = document.querySelector('#calculator');
const display = document.querySelector('.display');

calculator.addEventListener('click', onCalcClick);

function onCalcClick(evt) {
  const btn = evt.target;
  if (!btn.classList.contains('button')) return; 

  const val = btn.innerText.trim();

  if (btn.classList.contains('number')) {
    handleNumber(val);
  } else if (btn.classList.contains('operator')) {
    if (val === 'C') {
      resetAll();
    } else {
      handleOperator(val); // + - * /
    }
  } else if (btn.classList.contains('equals')) {
    handleEquals();
  }

  render();
}

function handleNumber(digit) {
  if (justEvaluated) {
    prevValue = null;
    currentOp = null;
    currentInput = '';
    justEvaluated = false;
  }
  if (digit === '0' && currentInput === '0') return;
  if (currentInput === '0') {
    currentInput = digit;    
  } else {
    currentInput += digit;   
  }
}

function handleOperator(op) {
  if (currentInput === '' && prevValue !== null) {
    currentOp = op;
    justEvaluated = false;
    return;
  }

  const n = toNumber(currentInput);

  if (prevValue === null) {
    prevValue = n;
  } else if (currentOp) {
    prevValue = compute(prevValue, n, currentOp);
  }

  currentOp = op;
  currentInput = ''; 
  justEvaluated = false;
}

function handleEquals() {
  if (prevValue === null || !currentOp || currentInput === '') return;

  const n = toNumber(currentInput);
  const result = compute(prevValue, n, currentOp);

  prevValue = result;
  currentOp = null;
  currentInput = '';
  justEvaluated = true;
}

function compute(a, b, op) {
  const fn = OPS[op];
  let res = fn ? fn(a, b) : a;
  if (Number.isFinite(res)) {
    res = +parseFloat(res.toFixed(10)); 
  }
  return res;
}

function toNumber(str) {
  if (str === '' || str == null) return 0;
  return Number(str);
}

function resetAll() {
  prevValue = null;
  currentInput = '';
  currentOp = null;
  justEvaluated = false;
}

function render() {
  if (currentInput !== '') {
    display.textContent = currentInput;
  } else if (prevValue !== null) {
    display.textContent = String(prevValue);
  } else {
    display.textContent = '0';
  }
}

render();
