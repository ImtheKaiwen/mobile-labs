// Accepts both "12.5" and "12,5"; returns NaN for anything that is not a full number.
const toNumber = (text) => (text.trim() === '' ? NaN : Number(text.trim().replace(',', '.')));

const round = (value) => Number(value.toFixed(4));

export function calculate(first, second, operation) {
  if (!first.trim() || !second.trim()) return { error: 'Lütfen iki sayıyı da giriniz.' };

  const a = toNumber(first);
  const b = toNumber(second);
  if (!Number.isFinite(a) || !Number.isFinite(b)) return { error: 'Geçerli bir sayı giriniz.' };
  if (operation === 'divide' && b === 0) return { error: 'Sıfıra bölme yapılamaz.' };

  const operations = {
    add: a + b,
    subtract: a - b,
    multiply: a * b,
    divide: a / b,
    percent: (a * b) / 100,
  };
  return { value: round(operations[operation]) };
}

export function gradeAverage(midterm, finalExam) {
  const a = toNumber(midterm);
  const b = toNumber(finalExam);
  const valid = (n) => n >= 0 && n <= 100;
  if (!valid(a) || !valid(b)) return { error: 'Notlar 0 ile 100 arasında olmalıdır.' };

  const value = round(a * 0.4 + b * 0.6);
  return { value, passed: value >= 50 };
}
