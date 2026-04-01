import { useState } from 'react';

function Navbar({ cartCount }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="navbar">
        <div className="container">
          <div className="navbar-inner">
            <a href="#" className="navbar-logo">DigiTools</a>

            <ul className="navbar-nav">
              <li><a href="#products">Products</a></li>
              <li><a href="#features">Features</a></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><a href="#steps">Testimonials</a></li>
              <li><a href="#steps">FAQ</a></li>
            </ul>

            <div className="navbar-right">
              <button className="cart-btn" onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="9" cy="21" r="1"/>
                  <circle cx="20" cy="21" r="1"/>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                </svg>
                {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
              </button>

              <button className="navbar-login">Login</button>
              <button className="navbar-signup">Get Started</button>

              <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
                <span /><span /><span />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className={`mobile-nav ${menuOpen ? 'open' : ''}`}>
        <a href="#products" onClick={() => setMenuOpen(false)}>Products</a>
        <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
        <a href="#pricing" onClick={() => setMenuOpen(false)}>Pricing</a>
        <a href="#steps" onClick={() => setMenuOpen(false)}>Testimonials</a>
        <a href="#steps" onClick={() => setMenuOpen(false)}>FAQ</a>
      </div>
    </>
  );
}

export default Navbar;
