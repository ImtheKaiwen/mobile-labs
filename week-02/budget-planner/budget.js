const toAmount = (text) => (text.trim() === '' ? 0 : Number(text.trim().replace(',', '.')));

// Thresholds are the example classification given in the lab sheet, not a financial standard.
function getStatus(ratio) {
  if (ratio <= 50) return { message: 'Bütçeniz dengeli görünüyor.', color: '#15803d' };
  if (ratio <= 75) return { message: 'Harcamalarınızı takip etmeye devam edin.', color: '#a16207' };
  if (ratio <= 100) return { message: 'Bütçenizin büyük bölümünü kullanıyorsunuz.', color: '#c2410c' };
  return { message: 'Giderleriniz gelirinizi aşıyor.', color: '#b91c1c' };
}

export function calculateBudget(form, fields) {
  if (!form.income.trim()) return { error: 'Lütfen gelir bilgisi giriniz.' };

  const income = toAmount(form.income);
  if (!Number.isFinite(income) || income <= 0) return { error: 'Geçerli bir gelir tutarı giriniz.' };

  const expenses = fields
    .filter((field) => field.key !== 'income')
    .map((field) => ({ label: field.label, amount: toAmount(form[field.key]) }));

  if (expenses.some((item) => !Number.isFinite(item.amount))) return { error: 'Giderler sayı olmalıdır.' };
  if (expenses.some((item) => item.amount < 0)) return { error: 'Giderler negatif olamaz.' };

  const total = expenses.reduce((sum, item) => sum + item.amount, 0);
  const remaining = income - total;
  const ratio = (total / income) * 100;
  const highest = expenses.reduce((max, item) => (item.amount > max.amount ? item : max));

  return {
    total,
    remaining,
    ratio,
    savingsRate: Math.max(0, (remaining / income) * 100),
    highest: highest.amount > 0 ? highest : null,
    breakdown: expenses.map((item) => ({ ...item, share: total ? (item.amount / total) * 100 : 0 })),
    status: getStatus(ratio),
  };
}
