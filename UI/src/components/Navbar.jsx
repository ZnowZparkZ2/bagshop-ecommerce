
import './Navbar.css';

function Navbar() {
  return (
    <header>
      <nav className="navbar">

        <a href="#home" className="logo">
          FOGUE
        </a>

        <ul className="nav-links">
          <li><a href="#home">HOME</a></li>
          <li><a href="#about">ABOUT</a></li>
          <li><a href="#products">PRODUCTS</a></li>
          <li><a href="#contact">CONTACT</a></li>
        </ul>

        <div className="nav-icons">

          <button type="button" aria-label="Account">
            <svg viewBox="0 0 24 24">
              <circle cx="12" cy="7" r="4" />
              <path d="M4 21v-2a8 8 0 0 1 16 0v2Z" />
            </svg>
          </button>

          <button type="button" aria-label="Shopping bag">
            <svg viewBox="0 0 24 24">
              <path d="M5 7h14l2 14H3L5 7Z" />
              <path d="M8 10V6a4 4 0 0 1 8 0v4" />
            </svg>
          </button>

        </div>

      </nav>

      <div className="navbar-decoration"></div>
    </header>
  );
}

export default Navbar;
