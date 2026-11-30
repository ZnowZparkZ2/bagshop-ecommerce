
import './ProductCard.css';

function ProductCard({ product, onAddToBag }) {

  const outOfStock = product.stock === 0;

  return (
    <article className="product-card">

      <img
        src={product.image}
        alt={`${product.color} ${product.name}`}
        className="product-card-image"
      />

      <div className="product-card-info">

        <h3>{product.name}</h3>

        <div className="product-availability">

          {outOfStock
            ? 'Out of stock'
            : `${product.stock} available`}

        </div>

        <div className="product-card-bottom">

          <p>₱{product.price.toLocaleString('en-PH')}</p>

          <button
            type="button"
            disabled={outOfStock}
            onClick={() => onAddToBag(product)}
          >
            {outOfStock ? 'Sold out' : 'Add to bag'}
          </button>

        </div>

      </div>

    </article>
  );
}

export default ProductCard;
