import type { FC } from 'react';
import type { Page } from '../../types';
import './Header.css';

interface HeaderProps {
  onNavigate: (page: Page) => void;
  cartItemCount: number;
}

const Header: FC<HeaderProps> = ({ onNavigate, cartItemCount }) => {
  return (
    <header className="header-container">
      <nav className="nav-menu">
        <button className="nav-button" onClick={() => onNavigate('shop')}>
          Магазин
        </button>
        <button className="nav-button" onClick={() => onNavigate('cart')}>
          🛒 Кошик ({cartItemCount})
        </button>
        {cartItemCount > 0 && (
          <button className="nav-button" onClick={() => onNavigate('checkout')}>
            Оформити замовлення
          </button>
        )}
      </nav>
    </header>
  );
};

export default Header;
