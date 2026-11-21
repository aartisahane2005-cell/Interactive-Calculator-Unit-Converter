// Project 01: Interactive Calculator & Unit Converter
// Frontend Web App Logic

document.addEventListener('DOMContentLoaded', () => {
  initTabs();
  initCalculator();
  initUnitConverter();
  initCurrencyConverter();
});

// ==========================================
// 1. TABS MANAGEMENT
// ==========================================
function initTabs() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-tab');

      tabButtons.forEach(b => b.classList.remove('active'));
      tabPanels.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const targetPanel = document.getElementById(targetId);
      if (targetPanel) {
        targetPanel.classList.add('active');
      }
    });
  });
}

// ==========================================
// 2. INTERACTIVE CALCULATOR
// ==========================================
function initCalculator() {
  const displayExpr = document.getElementById('calc-expression');
  const displayMain = document.getElementById('calc-display');
  const historyList = document.getElementById('calc-history-list');
  const btnClearHistory = document.getElementById('btn-clear-history');

  let currentInput = '0';
  let previousInput = '';
  let activeOperation = null;
  let isResetOnNextNum = false;
  let history = [];

  function updateDisplay() {
    displayMain.textContent = currentInput;
    if (activeOperation && previousInput !== '') {
      const opSymbol = {
        'add': '+',
        'subtract': '−',
        'multiply': '×',
        'divide': '÷',
        'percent': '%',
        'power': '^'
      }[activeOperation] || activeOperation;
      displayExpr.textContent = `${previousInput} ${opSymbol}`;
    } else {
      displayExpr.textContent = '';
    }
  }

  function inputDigit(digit) {
    if (currentInput === '0' || isResetOnNextNum) {
      currentInput = digit;
      isResetOnNextNum = false;
    } else {
      if (currentInput.length < 16) {
        currentInput += digit;
      }
    }
    updateDisplay();
  }

  function inputDecimal() {
    if (isResetOnNextNum) {
      currentInput = '0.';
      isResetOnNextNum = false;
      updateDisplay();
      return;
    }
    if (!currentInput.includes('.')) {
      currentInput += '.';
      updateDisplay();
    }
  }

  function handleOperation(op) {
    const num = parseFloat(currentInput);

    if (previousInput === '') {
      previousInput = currentInput;
      activeOperation = op;
      isResetOnNextNum = true;
    } else if (activeOperation) {
      if (!isResetOnNextNum) {
        calculateResult();
        previousInput = currentInput;
        isResetOnNextNum = true;
      }
      activeOperation = op;
    }
    updateDisplay();
  }

  function calculateResult() {
    if (!activeOperation || previousInput === '') return;

    const prev = parseFloat(previousInput);
    const curr = parseFloat(currentInput);
    let result = 0;
    let opSymbol = '';

    switch (activeOperation) {
      case 'add':
        result = prev + curr;
        opSymbol = '+';
        break;
      case 'subtract':
        result = prev - curr;
        opSymbol = '−';
        break;
      case 'multiply':
        result = prev * curr;
        opSymbol = '×';
        break;
      case 'divide':
        if (curr === 0) {
          alert('Error: Division by zero is undefined!');
          currentInput = 'Error';
          updateDisplay();
          isResetOnNextNum = true;
          return;
        }
        result = prev / curr;
        opSymbol = '÷';
        break;
      case 'percent':
        result = prev % curr;
        opSymbol = '%';
        break;
      case 'power':
        result = Math.pow(prev, curr);
        opSymbol = '^';
        break;
      default:
        return;
    }

    // Clean decimals to avoid IEEE float artifacts
    const rounded = Math.round(result * 1e8) / 1e8;
    const recordExpr = `${prev} ${opSymbol} ${curr}`;
    addHistoryItem(recordExpr, rounded);

    displayExpr.textContent = `${recordExpr} =`;
    currentInput = rounded.toString();
    previousInput = '';
    activeOperation = null;
    isResetOnNextNum = true;
    displayMain.textContent = currentInput;
  }

  function clearAll() {
    currentInput = '0';
    previousInput = '';
    activeOperation = null;
    isResetOnNextNum = false;
    updateDisplay();
  }

  function backspace() {
    if (isResetOnNextNum || currentInput === 'Error') {
      clearAll();
      return;
    }
    if (currentInput.length > 1) {
      currentInput = currentInput.slice(0, -1);
    } else {
      currentInput = '0';
    }
    updateDisplay();
  }

  function addHistoryItem(expr, res) {
    const empty = historyList.querySelector('.empty-history-text');
    if (empty) empty.remove();

    history.unshift({ expr, res });
    if (history.length > 20) history.pop();

    const item = document.createElement('div');
    item.className = 'history-item';
    item.innerHTML = `
      <span class="history-expr">${expr} =</span>
      <span class="history-res">${res}</span>
    `;
    item.addEventListener('click', () => {
      currentInput = res.toString();
      isResetOnNextNum = true;
      updateDisplay();
    });

    historyList.prepend(item);
  }

  if (btnClearHistory) {
    btnClearHistory.addEventListener('click', () => {
      history = [];
      historyList.innerHTML = '<p class="empty-history-text">No calculations yet. Use the keypad or your keyboard!</p>';
    });
  }

  // Keypad click handlers
  document.querySelectorAll('.calc-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.hasAttribute('data-num')) {
        inputDigit(btn.getAttribute('data-num'));
      } else if (btn.getAttribute('data-action') === 'decimal') {
        inputDecimal();
      } else if (btn.getAttribute('data-action') === 'clear') {
        clearAll();
      } else if (btn.getAttribute('data-action') === 'backspace') {
        backspace();
      } else if (btn.getAttribute('data-action') === 'calculate') {
        calculateResult();
      } else if (btn.hasAttribute('data-action')) {
        handleOperation(btn.getAttribute('data-action'));
      }
    });
  });

  // Physical keyboard support
  window.addEventListener('keydown', (e) => {
    const calcTab = document.getElementById('calc-tab');
    if (!calcTab || !calcTab.classList.contains('active')) return;

    if (e.key >= '0' && e.key <= '9') {
      inputDigit(e.key);
    } else if (e.key === '.') {
      inputDecimal();
    } else if (e.key === '+') {
      handleOperation('add');
    } else if (e.key === '-') {
      handleOperation('subtract');
    } else if (e.key === '*') {
      handleOperation('multiply');
    } else if (e.key === '/') {
      e.preventDefault();
      handleOperation('divide');
    } else if (e.key === '%') {
      handleOperation('percent');
    } else if (e.key === '^') {
      handleOperation('power');
    } else if (e.key === 'Enter' || e.key === '=') {
      e.preventDefault();
      calculateResult();
    } else if (e.key === 'Backspace') {
      backspace();
    } else if (e.key === 'Escape') {
      clearAll();
    }
  });

  updateDisplay();
}

// ==========================================
// 3. MULTI-UNIT CONVERTER
// ==========================================
function initUnitConverter() {
  const catButtons = document.querySelectorAll('.cat-btn');
  const inputFromVal = document.getElementById('unit-from-val');
  const selectFrom = document.getElementById('unit-from-select');
  const inputToVal = document.getElementById('unit-to-val');
  const selectTo = document.getElementById('unit-to-select');
  const btnSwap = document.getElementById('btn-swap-units');
  const formulaText = document.getElementById('unit-formula');
  const presetContainer = document.getElementById('preset-buttons');

  const unitData = {
    length: {
      units: {
        km: { label: 'Kilometers (km)', factor: 1000 },
        miles: { label: 'Miles (mi)', factor: 1609.344 },
        meters: { label: 'Meters (m)', factor: 1 },
        feet: { label: 'Feet (ft)', factor: 0.3048 },
        cm: { label: 'Centimeters (cm)', factor: 0.01 },
        inches: { label: 'Inches (in)', factor: 0.0254 }
      },
      defaultFrom: 'km',
      defaultTo: 'miles',
      presets: [
        { label: '5 km ➔ miles', from: 'km', to: 'miles', val: 5 },
        { label: '10 miles ➔ km', from: 'miles', to: 'km', val: 10 },
        { label: '100 m ➔ feet', from: 'meters', to: 'feet', val: 100 },
        { label: '6 feet ➔ meters', from: 'feet', to: 'meters', val: 6 }
      ]
    },
    temp: {
      units: {
        celsius: { label: 'Celsius (°C)' },
        fahrenheit: { label: 'Fahrenheit (°F)' },
        kelvin: { label: 'Kelvin (K)' }
      },
      defaultFrom: 'celsius',
      defaultTo: 'fahrenheit',
      presets: [
        { label: '0 °C ➔ °F (Freezing)', from: 'celsius', to: 'fahrenheit', val: 0 },
        { label: '100 °C ➔ °F (Boiling)', from: 'celsius', to: 'fahrenheit', val: 100 },
        { label: '98.6 °F ➔ °C (Body)', from: 'fahrenheit', to: 'celsius', val: 98.6 },
        { label: '37 °C ➔ °F (Body)', from: 'celsius', to: 'fahrenheit', val: 37 }
      ]
    },
    weight: {
      units: {
        kg: { label: 'Kilograms (kg)', factor: 1 },
        lbs: { label: 'Pounds (lbs)', factor: 0.45359237 },
        grams: { label: 'Grams (g)', factor: 0.001 },
        oz: { label: 'Ounces (oz)', factor: 0.02834952 }
      },
      defaultFrom: 'kg',
      defaultTo: 'lbs',
      presets: [
        { label: '1 kg ➔ lbs', from: 'kg', to: 'lbs', val: 1 },
        { label: '10 lbs ➔ kg', from: 'lbs', to: 'kg', val: 10 },
        { label: '500 g ➔ lbs', from: 'grams', to: 'lbs', val: 500 },
        { label: '70 kg ➔ lbs', from: 'kg', to: 'lbs', val: 70 }
      ]
    }
  };

  let currentCategory = 'length';

  function populateSelectors() {
    const data = unitData[currentCategory];
    selectFrom.innerHTML = '';
    selectTo.innerHTML = '';

    Object.entries(data.units).forEach(([key, val]) => {
      const optFrom = document.createElement('option');
      optFrom.value = key;
      optFrom.textContent = val.label;
      selectFrom.appendChild(optFrom);

      const optTo = document.createElement('option');
      optTo.value = key;
      optTo.textContent = val.label;
      selectTo.appendChild(optTo);
    });

    selectFrom.value = data.defaultFrom;
    selectTo.value = data.defaultTo;

    // Presets
    presetContainer.innerHTML = '';
    data.presets.forEach(p => {
      const b = document.createElement('button');
      b.className = 'btn-preset';
      b.textContent = p.label;
      b.addEventListener('click', () => {
        selectFrom.value = p.from;
        selectTo.value = p.to;
        inputFromVal.value = p.val;
        convert();
      });
      presetContainer.appendChild(b);
    });

    convert();
  }

  function convert() {
    const rawVal = parseFloat(inputFromVal.value);
    if (isNaN(rawVal)) {
      inputToVal.value = '';
      formulaText.textContent = 'Enter a valid number to convert.';
      return;
    }

    const fromUnit = selectFrom.value;
    const toUnit = selectTo.value;
    let result = 0;
    let formula = '';

    if (currentCategory === 'temp') {
      // Temperature special formulas
      let tempC = 0;
      if (fromUnit === 'celsius') tempC = rawVal;
      else if (fromUnit === 'fahrenheit') tempC = (rawVal - 32) * 5 / 9;
      else if (fromUnit === 'kelvin') tempC = rawVal - 273.15;

      if (toUnit === 'celsius') result = tempC;
      else if (toUnit === 'fahrenheit') result = (tempC * 9 / 5) + 32;
      else if (toUnit === 'kelvin') result = tempC + 273.15;

      if (fromUnit === 'celsius' && toUnit === 'fahrenheit') {
        formula = '°F = (°C × 9/5) + 32';
      } else if (fromUnit === 'fahrenheit' && toUnit === 'celsius') {
        formula = '°C = (°F − 32) × 5/9';
      } else {
        formula = `Direct thermal formula applied (${fromUnit} ➔ ${toUnit})`;
      }
    } else {
      // Factor based conversion
      const fromFactor = unitData[currentCategory].units[fromUnit].factor;
      const toFactor = unitData[currentCategory].units[toUnit].factor;
      const baseVal = rawVal * fromFactor;
      result = baseVal / toFactor;

      const singleRatio = fromFactor / toFactor;
      formula = `1 ${fromUnit} = ${(singleRatio).toFixed(6).replace(/\.?0+$/, '')} ${toUnit}`;
    }

    inputToVal.value = (Math.round(result * 100000) / 100000).toLocaleString();
    formulaText.textContent = formula;
  }

  // Category change
  catButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      catButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.getAttribute('data-category');
      populateSelectors();
    });
  });

  // Swap button
  btnSwap.addEventListener('click', () => {
    const temp = selectFrom.value;
    selectFrom.value = selectTo.value;
    selectTo.value = temp;
    convert();
  });

  inputFromVal.addEventListener('input', convert);
  selectFrom.addEventListener('change', convert);
  selectTo.addEventListener('change', convert);

  populateSelectors();
}

// ==========================================
// 4. CURRENCY CONVERTER
// ==========================================
function initCurrencyConverter() {
  const inputFrom = document.getElementById('curr-from-val');
  const selectFrom = document.getElementById('curr-from-select');
  const inputTo = document.getElementById('curr-to-val');
  const selectTo = document.getElementById('curr-to-select');
  const btnSwap = document.getElementById('btn-swap-curr');
  const rateBadge = document.getElementById('curr-rate-badge');

  // Realistic exchange rates relative to 1 USD
  const ratesToUSD = {
    USD: 1.00,
    INR: 86.50,
    EUR: 0.95,
    GBP: 0.79,
    CAD: 1.40,
    AED: 3.67,
    JPY: 154.20
  };

  function convertCurrency() {
    const amount = parseFloat(inputFrom.value);
    if (isNaN(amount) || amount < 0) {
      inputTo.value = '';
      rateBadge.textContent = 'Enter a valid positive amount.';
      return;
    }

    const fromCurr = selectFrom.value;
    const toCurr = selectTo.value;

    const rateFrom = ratesToUSD[fromCurr];
    const rateTo = ratesToUSD[toCurr];

    const inUSD = amount / rateFrom;
    const result = inUSD * rateTo;

    const singleRate = rateTo / rateFrom;

    inputTo.value = result.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    rateBadge.textContent = `1 ${fromCurr} ≈ ${singleRate.toFixed(4)} ${toCurr}`;
  }

  btnSwap.addEventListener('click', () => {
    const temp = selectFrom.value;
    selectFrom.value = selectTo.value;
    selectTo.value = temp;
    convertCurrency();
  });

  inputFrom.addEventListener('input', convertCurrency);
  selectFrom.addEventListener('change', convertCurrency);
  selectTo.addEventListener('change', convertCurrency);

  convertCurrency();
}
