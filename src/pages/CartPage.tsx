import type { FC } from 'react';
import type { CartItem } from '../types';

interface CartPageProps {
  cartItems: CartItem[];
  onCheckout: () => void;
}

const CartPage: FC<CartPageProps> = ({ cartItems, onCheckout }) => {
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return (
    <div className="cart-container">
      <h1>Кошик</h1>
      {cartItems.length === 0 ? (
        <p>Твій кошик порожній.</p>
      ) : (
        <div className="cart-list">
          {cartItems.map((item) => (
            <div key={item._id} className="cart-item">
              <h3>{item.name}</h3>
              <p>Ціна: {item.price} грн</p>
              <p>Кількість: {item.quantity}</p>
              <p>Сума: {(item.price * item.quantity).toFixed(2)} грн</p>
            </div>
          ))}
          <div className="cart-total">
            <h2>Загальна сума: {total.toFixed(2)} грн</h2>
            <button onClick={onCheckout} className="checkout-btn">
              Оформити замовлення
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
