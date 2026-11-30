
import { useState } from 'react';
import { Link } from 'react-router';
import { calculateTotals, formatPrice } from '../utils/cartTotals';
import './Checkout.css';

function Checkout({ items, promoApplied, clearBag }) {

  const [customer, setCustomer] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: ''
  });

  const [confirmedOrder, setConfirmedOrder] = useState(null);
  const [error, setError] = useState('');

  const { subtotal, shipping, discount, total } =
    calculateTotals(items, promoApplied);

  // Update customer information
  function handleChange(event) {
    const { name, value } = event.target;

    setCustomer(previous => ({
      ...previous,
      [name]: value
    }));
  }

  // Confirm the demo order
  function handleSubmit(event) {
    event.preventDefault();

    if (items.length === 0) return;

    if (Object.values(customer).some(value => !value.trim())) {
      setError('Please complete all shipping details.');
      return;
    }

    setError('');

    setConfirmedOrder({
      total: total,
      quantity: items.reduce(
        (sum, item) => sum + item.quantity,
        0
      )
    });

    clearBag();

    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // Order confirmation interface
  if (confirmedOrder) {
    return (
      <section className="checkout-page">

        <div className="order-confirmation">

          <div className="confirmation-icon">✓</div>

          <h1>Thank you!</h1>

          <h2>Order confirmation</h2>

          <p>
            Your demo order has been completed successfully.
          </p>

          <div className="confirmation-details">

            <p>
              Items: {confirmedOrder.quantity}
            </p>

            <p>
              Total: {formatPrice(confirmedOrder.total)}
            </p>

            <p>Payment: Cash on Delivery</p>

          </div>

          <p className="checkout-note">
            This is a preview. No actual order has been placed.
          </p>

          <Link
            to="/products"
            className="checkout-link"
          >
            Continue shopping
          </Link>

        </div>

      </section>
    );
  }

  // Prevent checkout with an empty bag
  if (items.length === 0) {
    return (
      <section className="checkout-page">

        <div className="order-confirmation">

          <h1>Your bag is empty</h1>

          <p>Add something lovely before checking out.</p>

          <Link
            to="/products"
            className="checkout-link"
          >
            Browse products
          </Link>

        </div>

      </section>
    );
  }

  return (
    <section className="checkout-page">

      <div className="checkout-heading">

        <h1>CHECKOUT</h1>

        <p>You're one step closer to something lovely.</p>

      </div>

      <form
        className="checkout-layout"
        onSubmit={handleSubmit}
      >

        <div className="checkout-details">

          <h2>Shipping details</h2>

          <div className="checkout-field">

            <label htmlFor="fullName">Full name</label>

            <input
              type="text"
              id="fullName"
              name="fullName"
              value={customer.fullName}
              onChange={handleChange}
              autoComplete="name"
              required
            />

          </div>

          <div className="checkout-field">

            <label htmlFor="email">Email address</label>

            <input
              type="email"
              id="email"
              name="email"
              value={customer.email}
              onChange={handleChange}
              autoComplete="email"
              required
            />

          </div>

          <div className="checkout-field">

            <label htmlFor="phone">Phone number</label>

            <input
              type="tel"
              id="phone"
              name="phone"
              value={customer.phone}
              onChange={handleChange}
              autoComplete="tel"
              required
            />

          </div>

          <div className="checkout-field">

            <label htmlFor="address">Complete address</label>

            <textarea
              id="address"
              name="address"
              value={customer.address}
              onChange={handleChange}
              autoComplete="street-address"
              required
            />

          </div>

          <div className="checkout-address-row">

            <div className="checkout-field">

              <label htmlFor="city">
                City / Municipality
              </label>

              <input
                type="text"
                id="city"
                name="city"
                value={customer.city}
                onChange={handleChange}
                autoComplete="address-level2"
                required
              />

            </div>

            <div className="checkout-field">

              <label htmlFor="postalCode">
                Postal code
              </label>

              <input
                type="text"
                id="postalCode"
                name="postalCode"
                value={customer.postalCode}
                onChange={handleChange}
                inputMode="numeric"
                pattern="[0-9]{4}"
                maxLength={4}
                autoComplete="postal-code"
                required
              />

            </div>

          </div>

          <h2 className="payment-heading">
            Payment method
          </h2>

          <label className="payment-option">

            <input
              type="radio"
              name="payment"
              value="COD"
              defaultChecked
            />

            <div>
              <strong>Cash on Delivery</strong>
              <p>Pay when your order arrives.</p>
            </div>

          </label>

          <Link to="/cart" className="back-to-bag">
            ← Back to your bag
          </Link>

        </div>

        <div className="checkout-summary">

          <h2>Order summary</h2>

          {items.map(item => (

            <div
              className="checkout-item"
              key={item.id}
            >

              <img
                src={item.image}
                alt={item.name}
              />

              <div className="checkout-item-info">

                <h3>{item.name}</h3>

                <p>{item.color}</p>

                <p>Quantity: {item.quantity}</p>

                <strong>
                  {formatPrice(item.price * item.quantity)}
                </strong>

              </div>

            </div>

          ))}

          <div className="checkout-totals">

            <div className="checkout-summary-row">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>

            <div className="checkout-summary-row">
              <span>Shipping</span>
              <span>
                {shipping === 0
                  ? 'Free'
                  : formatPrice(shipping)}
              </span>
            </div>

            {promoApplied && (

              <div className="checkout-summary-row checkout-discount">
                <span>Discount (FOGUE10)</span>
                <span>-{formatPrice(discount)}</span>
              </div>

            )}

            <div className="checkout-total">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>

          </div>

          {error && (
            <p className="checkout-error" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="confirm-order-button"
          >
            Confirm order
          </button>

          <p className="checkout-note">
            Payment method: Cash on Delivery
          </p>

        </div>

      </form>

    </section>
  );
}

export default Checkout;
