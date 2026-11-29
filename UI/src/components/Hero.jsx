
import './Hero.css';
import { Link } from 'react-router';
import lamp from '../assets/lamp.png';
import heroBag from '../assets/hero-bag.png';
import FeaturedProducts from './FeaturedProducts';


function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-wallpaper"></div>
      <div className="hero-wall-panel"></div>
      <div className="hero-floor"></div>

      <img
        src={lamp}
        alt="Vintage floor lamp"
        className="hero-lamp"
      />

      <div className="hero-content">

        <h1>The Pinkiest is the Best</h1>

        <p>Get your perfect bags now!</p>

        <Link to="/products" className="shop-button">
  SHOP NOW
</Link>

      </div>

      <img
        src={heroBag}
        alt="FOGUE featured handbag"
        className="hero-bag"
      />

      <FeaturedProducts />

    </section>
  );
}

export default Hero;
