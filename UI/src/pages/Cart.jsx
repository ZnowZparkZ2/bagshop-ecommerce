
import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { calculateTotals, formatPrice } from '../utils/cartTotals';
import './Cart.css';

function Cart({
  items,
  changeQuantity,
  removeFromBag,
  promoApplied,
  setPromoApplied
}) {

  const [promoCode, setPromoCode] = useState(
    promoApplied ? 'FOGUE10' : ''
  );

  const [promoMessage, setPromoMessage] = useState('');

  const navigate = useNavigate();

  const { subtotal, shipping, discount, total } =
    calculateTotals(items, promoApplied);

  function applyPromo(event) {
    event.preventDefault();

    if (promoCode.trim().toUpperCase() === 'FOGUE10') {
      setPromoApplied(true);
      setPromoMessage('Promo code applied successfully!');
    } else {
      setPromoApplied(false);
      setPromoMessage('Invalid promo code.');
    }
  }

  function placeOrder() {
    navigate('/checkout');
  }

  return (
    <section className="cart-page">

      <h1>YOUR BAG</h1>

      <div className="cart-layout">

        <div className="cart-items">

          <h2>Items</h2>

          {items.length === 0 ? (

            <div className="empty-cart">

              <h3>Your bag is empty.</h3>

              <p>Find something lovely in our collection.</p>

              <Link
                to="/products"
                className="continue-shopping"
              >
                Continue shopping
              </Link>

            </div>

          ) : (

            items.map(item => (

              <div className="cart-item" key={item.id}>

                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-item-image"
                />

                <div className="cart-item-details">

                  <h3>{item.name}</h3>

                  <div className="cart-item-controls">

                    <span className="cart-item-unit-price">
                      {formatPrice(item.price)} each
                    </span>

                    <div className="quantity-controls">

                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        disabled={item.quantity === 1}
                        onClick={() => changeQuantity(item.id, -1)}
                      >
                        −
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() => changeQuantity(item.id, 1)}
                      >
                        +
                      </button>

                    </div>

                    <button
                      type="button"
                      className="remove-item"
                      onClick={() => removeFromBag(item.id)}
                    >
                      Remove
                    </button>

                  </div>

                </div>

                <p className="cart-item-price">
                  {formatPrice(item.price * item.quantity)}
                </p>

              </div>

            ))

          )}

        </div>

        <div className="cart-summary">

          <h2>Order summary</h2>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>

          <div className="summary-row">

            <span>Shipping</span>

            <span>
              {items.length === 0
                ? '—'
                : shipping === 0
                  ? 'Free'
                  : formatPrice(shipping)}
            </span>

          </div>

          {promoApplied && items.length > 0 && (

            <div className="summary-row discount-row">

              <span>Discount (10%)</span>

              <span>-{formatPrice(discount)}</span>

            </div>

          )}

          <div className="summary-total">

            <span>Total</span>

            <span>{formatPrice(total)}</span>

          </div>

          <form
            className="promo-form"
            onSubmit={applyPromo}
          >

            <input
              type="text"
              aria-label="Promo code"
              placeholder="Promo code"
              value={promoCode}
              onChange={event => setPromoCode(event.target.value)}
              disabled={items.length === 0}
            />

            <button
              type="submit"
              disabled={items.length === 0}
            >
              Apply
            </button>

          </form>

          <p className="promo-message" aria-live="polite">
            {promoMessage || (
              promoApplied
                ? 'FOGUE10 is applied.'
                : 'Try FOGUE10 for 10% off.'
            )}
          </p>

          <button
            type="button"
            className="place-order-button"
            disabled={items.length === 0}
            onClick={placeOrder}
          >
            Place order
          </button>

          <p className="shipping-note">
            Free shipping on orders over ₱5,000
          </p>

        </div>

      </div>

    </section>
  );
}

export default Cart;
