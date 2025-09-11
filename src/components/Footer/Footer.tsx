import type { FC } from 'react';
import './Footer.css';

const Footer: FC = () => {
  return (
    <footer className="footer-container">
      <p>© 2025 Flower Delivery</p>
      <nav>
        <a href="#">Про нас</a> | <a href="#">Контакти</a>
      </nav>
    </footer>
  );
};

export default Footer;
