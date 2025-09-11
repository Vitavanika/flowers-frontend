import type { FC } from 'react';
import type { CartItem as CartItemType } from '../../types';
import './CartItem.css';

interface CartItemProps {
  item: CartItemType;
  updateQuantity: (id: string, newQuantity: number) => void;
  removeFromCart: (id: string) => void;
}

const CartItem: FC<CartItemProps> = ({
  item,
  updateQuantity,
  removeFromCart,
}) => {
  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} className="cart-item-image" />
      <div className="cart-item-info">
        <h3>{item.name}</h3>
        <p>Ціна: {(item.price * item.quantity).toFixed(2)} грн</p>
      </div>
      <div className="cart-item-actions">
        <div className="cart-item-quantity-controls">
          <button
            onClick={() => updateQuantity(item._id, item.quantity - 1)}
            disabled={item.quantity <= 1}
          >
            -
          </button>
          <span className="cart-item-quantity">{item.quantity}</span>
          <button onClick={() => updateQuantity(item._id, item.quantity + 1)}>
            +
          </button>
        </div>
        <button
          className="remove-item-btn"
          onClick={() => removeFromCart(item._id)}
        >
          Видалити
        </button>
      </div>
    </div>
  );
};

export default CartItem;
