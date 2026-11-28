
import './FeaturedProducts.css';

import bag1 from '../assets/bag1.png';
import bag2 from '../assets/bag2.png';
import bag3 from '../assets/bag3.png';

function FeaturedProducts() {
  return (
    <section className="featured-products" id="products">

      <div className="product-frame">
        <img src={bag1} alt="Pink Fur Handbag" />
      </div>

      <div className="product-frame">
        <img src={bag2} alt="Washed Denim Handbag" />
      </div>

      <div className="product-frame">
        <img src={bag3} alt="Pastel Pink Handbag" />
      </div>

    </section>
  );
}

export default FeaturedProducts;
