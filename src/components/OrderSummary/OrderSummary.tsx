import type { FC } from 'react';
import type { CartItem } from '../../types';
import './OrderSummary.css';

interface OrderSummaryProps {
  items: CartItem[];
  totalPrice: number;
}

const OrderSummary: FC<OrderSummaryProps> = ({ items, totalPrice }) => {
  return (
    <div className="order-summary-container">
      <h2>Ваше замовлення</h2>
      {items.length === 0 ? (
        <p>Ваш кошик порожній.</p>
      ) : (
        <ul>
          {items.map((item) => {
            if (!item.price || !item.quantity) {
              return null;
            }
            return (
              <li key={item._id}>
                {item.name} x {item.quantity} -{' '}
                {(item.price * item.quantity).toFixed(2)} грн
              </li>
            );
          })}
        </ul>
      )}
      <h3>Загальна сума: {totalPrice.toFixed(2)} грн</h3>
    </div>
  );
};

export default OrderSummary;
