(function () {
  const exprEl = document.getElementById('expr');
  const valEl  = document.getElementById('val');

  let expr       = '';
  let justEvaled = false;

  function updateDisplay(value) {
    valEl.textContent = value === '' ? '0' : value;
  }

  function appendToExpr(char) {
    if (justEvaled && /[\d.]/.test(char)) {
      expr = '';
    }
    justEvaled = false;
    expr += char;
    exprEl.textContent = expr.replace(/\*/g, '×').replace(/\//g, '÷');
    updateDisplay(expr);
  }

  function calculate() {
    if (!expr) return;

    exprEl.textContent = expr.replace(/\*/g, '×').replace(/\//g, '÷') + ' =';

    try {
      let result = Function('"use strict"; return (' + expr + ')')();

      if (!isFinite(result)) throw new Error('Divisão por zero');

      result = parseFloat(result.toPrecision(12));
      expr   = String(result);
      updateDisplay(expr);
    } catch (e) {
      updateDisplay('Erro');
      expr = '';
    }

    justEvaled = true;
  }

  function backspace() {
    if (justEvaled) {
      expr = '';
      justEvaled = false;
      exprEl.textContent = '';
      updateDisplay('0');
      return;
    }
    expr = expr.slice(0, -1);
    exprEl.textContent = expr.replace(/\*/g, '×').replace(/\//g, '÷');
    updateDisplay(expr || '0');
  }

  function clear() {
    expr       = '';
    justEvaled = false;
    exprEl.textContent = '';
    updateDisplay('0');
  }

  document.getElementById('calc').addEventListener('click', function (e) {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;

    const action = btn.dataset.action;
    const val    = btn.dataset.val;

    if (action === 'num') {
      if (val === '.' && expr.split(/[+\-*/]/).pop().includes('.')) return;
      appendToExpr(val);

    } else if (action === 'op') {
      if (val === '%') {
        if (expr && /[\d.]$/.test(expr)) appendToExpr('/100');
      } else {
        if (!expr && val === '-') { appendToExpr(val); return; }
        if (expr && /[+\-*/]$/.test(expr)) expr = expr.slice(0, -1);
        if (expr) appendToExpr(val);
      }

    } else if (action === 'clear') {
      clear();

    } else if (action === 'backspace') {
      backspace();

    } else if (action === 'equals') {
      calculate();
    }
  });

  document.addEventListener('keydown', function (e) {
    const numOp = { '0':'0','1':'1','2':'2','3':'3','4':'4',
                    '5':'5','6':'6','7':'7','8':'8','9':'9',
                    '.':'.', '+':'+', '-':'-', '*':'*', '/':'/' };

    if (numOp[e.key] !== undefined) {
      appendToExpr(numOp[e.key]);
    } else if (e.key === 'Enter' || e.key === '=') {
      calculate();
    } else if (e.key === 'Backspace') {
      backspace();
    } else if (e.key === 'Escape' || e.key.toLowerCase() === 'c') {
      clear();
    }
  });
})();