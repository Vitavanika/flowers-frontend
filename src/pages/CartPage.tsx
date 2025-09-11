import type { FC } from 'react';
import type { CartItem as CartItemType } from '../types';
import CartItem from '../components/CartItem/CartItem';
import './CartPage.css';

interface CartPageProps {
  cartItems: CartItemType[];
  onCheckout: () => void;
  updateQuantity: (id: string, newQuantity: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
}

const CartPage: FC<CartPageProps> = ({
  cartItems,
  onCheckout,
  updateQuantity,
  removeFromCart,
  clearCart,
}) => {
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="cart-page-container">
      <h1>Кошик</h1>
      {cartItems.length === 0 ? (
        <p>Ваш кошик порожній.</p>
      ) : (
        <>
          <p className="cart-total-items">Усього товарів: {totalItems}</p>
          <div className="cart-items-list">
            {cartItems.map((item) => (
              <CartItem
                key={item._id}
                item={item}
                updateQuantity={updateQuantity}
                removeFromCart={removeFromCart}
              />
            ))}
          </div>
          <div className="cart-summary">
            <h3>Загальна сума: {total.toFixed(2)} грн</h3>
            <div className="cart-summary-actions">
              <button className="clear-cart-btn" onClick={clearCart}>
                Очистити кошик
              </button>
              <button className="checkout-btn" onClick={onCheckout}>
                Оформити замовлення
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;
