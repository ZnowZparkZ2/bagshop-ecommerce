
import { useState } from 'react';
import ProductCard from '../components/ProductCard';
import './Products.css';

function Products({ products, onAddToBag }) {

  const [selectedColor, setSelectedColor] = useState('All');

  const colors = ['All', 'Pink', 'White', 'Blue'];

  const filteredProducts = selectedColor === 'All'
    ? products
    : products.filter(
        product => product.color === selectedColor
      );

  return (
    <section className="products-page">

      <div className="products-heading">

        <h1>PRODUCTS</h1>

        <p>Soft pinks, sheer layers and a little sparkle.</p>

        <div className="product-filters">

          {colors.map(color => (

            <button
              key={color}
              type="button"
              aria-pressed={selectedColor === color}
              className={
                selectedColor === color ? 'active' : ''
              }
              onClick={() => setSelectedColor(color)}
            >
              {color}
            </button>

          ))}

        </div>

      </div>

      <div className="products-grid">

        {filteredProducts.map(product => (

          <ProductCard
            key={product.id}
            product={product}
            onAddToBag={onAddToBag}
          />

        ))}

      </div>

      {filteredProducts.length === 0 && (
        <p className="products-empty">
          No products available.
        </p>
      )}

    </section>
  );
}

export default Products;
