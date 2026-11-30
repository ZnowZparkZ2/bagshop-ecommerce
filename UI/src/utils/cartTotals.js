
export function calculateTotals(items, promoApplied = false) {

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shipping = subtotal === 0 || subtotal > 5000
    ? 0
    : 150;

  const discount = promoApplied
    ? Math.round(subtotal * 0.10 * 100) / 100
    : 0;

  const total = subtotal + shipping - discount;

  return {
    subtotal,
    shipping,
    discount,
    total
  };
}

export function formatPrice(price) {
  return '₱' + price.toLocaleString('en-PH', {
    maximumFractionDigits: 2
  });
}
