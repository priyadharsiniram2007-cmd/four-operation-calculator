
document.getElementById('operations').onclick = e => {
  const op = e.target.dataset.op;

  if (!op) return;

  const a = document.getElementById('a').value;
  const b = document.getElementById('b').value;
  const result = document.getElementById('result');

  if (a.trim() === '' || b.trim() === '') {
    result.textContent = 'Please enter both numbers.';
    return;
  }

  const num1 = Number(a);
  const num2 = Number(b);

  if (!Number.isFinite(num1) || !Number.isFinite(num2)) {
    result.textContent = 'Please enter valid numbers.';
    return;
  }

  let answer;

  switch (op) {
    case '+':
      answer = num1 + num2;
      break;

    case '-':
      answer = num1 - num2;
      break;

    case '*':
      answer = num1 * num2;
      break;

    case '/':
      if (num2 === 0) {
        result.textContent = 'Cannot divide by zero.';
        return;
      }
      answer = num1 / num2;
      break;

    default:
      return;
  }

  result.textContent = 'Result: ' + answer;
};
