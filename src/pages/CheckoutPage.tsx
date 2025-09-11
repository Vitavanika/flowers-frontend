import { useState } from 'react';
import type { FC } from 'react';
import type { CartItem, OrderData } from '../types';

interface CheckoutPageProps {
  cartItems: CartItem[];
  onOrderSubmit: (orderData: OrderData) => void;
}

const CheckoutPage: FC<CheckoutPageProps> = ({ cartItems, onOrderSubmit }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!name || !email || !phone || !address) {
      alert('Будь ласка, заповніть усі поля!');
      return;
    }

    const formattedTotal = parseFloat(total.toFixed(2));

    const orderData: OrderData = {
      customer: {
        name,
        email,
        phone,
        address,
      },
      flowers: cartItems.map((item) => ({
        flowerId: item._id,
        quantity: item.quantity,
      })),
      totalPrice: formattedTotal,
    };

    onOrderSubmit(orderData);
  };

  return (
    <div className="checkout-container">
      <h1>Оформлення замовлення</h1>
      <div className="checkout-summary">
        <h2>Ваше замовлення</h2>
        {cartItems.length === 0 ? (
          <p>Ваш кошик порожній.</p>
        ) : (
          <ul>
            {cartItems.map((item) => (
              <li key={item._id}>
                {item.name} x {item.quantity} -{' '}
                {(item.price * item.quantity).toFixed(2)} грн
              </li>
            ))}
          </ul>
        )}
        <h3>Загальна сума: {total.toFixed(2)} грн</h3>
      </div>

      <form onSubmit={handleSubmit} className="checkout-form">
        <h2>Контактні дані</h2>
        <div>
          <label htmlFor="name">Ім'я:</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="email">Електронна пошта:</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="phone">Номер телефону:</label>
          <input
            id="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="address">Адреса:</label>
          <input
            id="address"
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="submit-order-btn">
          Створити замовлення
        </button>
      </form>
    </div>
  );
};

export default CheckoutPage;
