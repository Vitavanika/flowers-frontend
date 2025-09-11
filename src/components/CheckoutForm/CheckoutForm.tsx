import type { FC } from 'react';
import React, { useState } from 'react';
import type { OrderData, CartItem } from '../../types';
import './CheckoutForm.css';

interface CheckoutFormProps {
  cartItems: CartItem[];
  onOrderSubmit: (orderData: OrderData) => void;
}

const CheckoutForm: FC<CheckoutFormProps> = ({ cartItems, onOrderSubmit }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!name || !email || !phone || !address) {
      alert('Будь ласка, заповніть усі поля!');
      return;
    }

    const total = cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );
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
  );
};

export default CheckoutForm;
