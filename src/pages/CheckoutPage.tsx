import type { FC } from 'react';
import type { CartItem, OrderData } from '../types';
import CheckoutForm from '../components/CheckoutForm/CheckoutForm';
import OrderSummary from '../components/OrderSummary/OrderSummary';
import './CheckoutPage.css';

interface CheckoutPageProps {
  cartItems: CartItem[];
  onOrderSubmit: (orderData: OrderData) => void;
}

const CheckoutPage: FC<CheckoutPageProps> = ({ cartItems, onOrderSubmit }) => {
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  if (cartItems.length === 0) {
    return (
      <div className="checkout-container">
        <h1>Оформлення замовлення</h1>
        <p>Ваш кошик порожній. Поверніться до магазину, щоб додати товари.</p>
      </div>
    );
  }

  return (
    <div className="checkout-container">
      <h1>Оформлення замовлення</h1>
      <div className="checkout-content">
        <OrderSummary items={cartItems} totalPrice={total} />
        <CheckoutForm cartItems={cartItems} onOrderSubmit={onOrderSubmit} />
      </div>
    </div>
  );
};

export default CheckoutPage;
