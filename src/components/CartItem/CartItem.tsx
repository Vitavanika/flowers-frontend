import type { FC } from 'react';
import type { CartItem as CartItemType } from '../../types';
import './CartItem.css';

interface CartItemProps {
  item: CartItemType;
}

const CartItem: FC<CartItemProps> = ({ item }) => {
  return (
    <div className="cart-item">
      <div className="cart-item-info">
        <h3>{item.name}</h3>
        <p>Кількість: {item.quantity}</p>
        <p>Ціна: {(item.price * item.quantity).toFixed(2)} грн</p>
      </div>
    </div>
  );
};

export default CartItem;
