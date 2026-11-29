
import { Link } from 'react-router';
import './Navbar.css';

function Navbar({ bagCount = 0 }) {
  return (
    <header>

      <nav className="navbar">

        <Link to="/" className="logo">
          FOGUE
        </Link>

        <ul className="nav-links">

          <li><Link to="/">HOME</Link></li>

          <li><Link to="/#about">ABOUT</Link></li>

          <li><Link to="/products">PRODUCTS</Link></li>

          <li><Link to="/#contact">CONTACT</Link></li>

        </ul>

        <div className="nav-icons">

          <Link
            to="/login"
            className="account-icon"
            aria-label="Account"
          >
            <svg viewBox="0 0 24 24">
              <circle cx="12" cy="7" r="4" />
              <path d="M4 21v-2a8 8 0 0 1 16 0v2Z" />
            </svg>
          </Link>

          <Link
            to="/cart"
            className="bag-icon"
            aria-label={`Shopping bag, ${bagCount} items`}
          >

            <svg viewBox="0 0 24 24">
              <path d="M5 7h14l2 14H3L5 7Z" />
              <path d="M8 10V6a4 4 0 0 1 8 0v4" />
            </svg>

            {bagCount > 0 && (
              <span className="bag-count">
                {bagCount}
              </span>
            )}

          </Link>

        </div>

      </nav>

      <div className="navbar-decoration"></div>

    </header>
  );
}

export default Navbar;
