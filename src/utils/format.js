export function formatCurrency(value, locale = 'en-US', currency = 'USD') {
  try {
    return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(value);
  } catch (e) {
    return `$${Number(value).toFixed(2)}`;
  }
}
