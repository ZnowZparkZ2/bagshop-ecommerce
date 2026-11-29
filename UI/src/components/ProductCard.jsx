
import './ProductCard.css';

function ProductCard({ product, onAddToBag }) {
  return (
    <article className="product-card">

      <img
        src={product.image}
        alt={`${product.color} ${product.name}`}
        className="product-card-image"
      />

      <div className="product-card-info">

        <h3>{product.name}</h3>

        <div className="product-card-bottom">

          <p>₱{product.price.toLocaleString('en-PH')}</p>

          <button
            type="button"
            onClick={() => onAddToBag(product)}
          >
            Add to bag
          </button>

        </div>

      </div>

    </article>
  );
}

export default ProductCard;
