
import React from 'react';
import { FaHeart } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="footer-section">
      <div className="container">
        <div className="footer-content">
          <h3>Arya<span>.</span></h3>

          <p>
            Building modern web applications with passion
            and continuous learning.
          </p>

          <div className="footer-divider"></div>

          <p className="copyright">
            © {new Date().getFullYear()} Arya Saju.
            Made with <FaHeart className="heart-icon" /> using React.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
