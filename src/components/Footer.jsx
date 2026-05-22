import React from 'react';

export default function Footer() {
  return (
    <footer>
      <div className="footer-container">
        <div className="footer-brand">
          <div className="logo-area">
            <span className="logo-icon">🪴</span>
            <span className="logo-text">Planto.</span>
          </div>
          <p className="brand-desc">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
          <div className="social-links">
            <a href="#fb">FB</a>
            <a href="#tw">TW</a>
            <a href="#li">LI</a>
          </div>
        </div>

        <div className="footer-links">
          <h4>Quick Link's</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#types">Type's Of plant's</a></li>
            <li><a href="#contact">Contact</a></li>
            <li><a href="#privacy">Privacy</a></li>
          </ul>
        </div>

        <div className="footer-subscribe">
          <h4>For Every Update.</h4>
          <form className="subscribe-form" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Enter Email" required />
            <button type="submit" className="subscribe-btn">Subscribe</button>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <span className="copyright">planto © all right reserve</span>
      </div>
    </footer>
  );
}
