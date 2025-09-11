import type { FC } from 'react';
import type { CartItem, OrderData } from '../types';
import CheckoutForm from '../components/CheckoutForm/CheckoutForm';
import OrderSummary from '../components/OrderSummary/OrderSummary';

interface CheckoutPageProps {
  cartItems: CartItem[];
  onOrderSubmit: (orderData: OrderData) => void;
}

const CheckoutPage: FC<CheckoutPageProps> = ({ cartItems, onOrderSubmit }) => {
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return (
    <div className="checkout-container">
      <h1>Оформлення замовлення</h1>
      <OrderSummary items={cartItems} totalPrice={total} />
      <CheckoutForm cartItems={cartItems} onOrderSubmit={onOrderSubmit} />
    </div>
  );
};

export default CheckoutPage;
