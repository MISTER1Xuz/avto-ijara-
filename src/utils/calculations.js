export function calculateTotalPrice(dailyPrice, days) {
  const safePrice = Number(dailyPrice) || 0;
  const safeDays = Math.max(1, Math.floor(Number(days) || 1));
  return safePrice * safeDays;
}

export function calculateCartTotal(items) {
  if (!Array.isArray(items)) return 0;
  return items.reduce((sum, item) => {
    return sum + calculateTotalPrice(item.dailyPrice, item.days);
  }, 0);
}

export function formatCurrency(amount) {
  const num = Number(amount) || 0;
  const formatted = num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return `${formatted} so'm`;
}

export function formatDate(isoString) {
  if (!isoString) return '—';
  try {
    const date = new Date(isoString);
    return new Intl.DateTimeFormat('uz-UZ', {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  } catch {
    return isoString;
  }
}

export function generateOrderId(prefix = 'REQ') {
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${randomPart}`;
}
