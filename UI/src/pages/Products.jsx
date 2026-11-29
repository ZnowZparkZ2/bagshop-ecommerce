
import { useState } from 'react';
import ProductCard from '../components/ProductCard';
import products from '../data/products';
import './Products.css';

function Products({ onAddToBag }) {

  const [selectedColor, setSelectedColor] = useState('All');

  const colors = ['All', 'Pink', 'White', 'Blue'];

  // Filter products based on the selected color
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
              className={selectedColor === color ? 'active' : ''}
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

    </section>
  );
}

export default Products;
