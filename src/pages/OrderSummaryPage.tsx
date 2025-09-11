import type { FC } from 'react';
import type { OrderResponse, CartItem, CustomerData } from '../types';
import OrderSummary from '../components/OrderSummary/OrderSummary';
import './OrderSummaryPage.css';

export interface OrderResponseWithItems extends OrderResponse {
  data: {
    _id: string;
    customer: CustomerData;
    flowers: Array<{
      flowerId: {
        _id: string;
        name: string;
        price: number;
        image: string;
      };
      quantity: number;
    }>;
    totalPrice: number;
    status: string;
  };
}

interface OrderSummaryPageProps {
  order: OrderResponseWithItems | null;
  onGoHome: () => void;
}

const OrderSummaryPage: FC<OrderSummaryPageProps> = ({ order, onGoHome }) => {
  if (!order) {
    return (
      <div className="summary-container">
        <h1>Помилка</h1>
        <p>Немає даних про замовлення.</p>
        <button className="btn btn-primary" onClick={onGoHome}>
          Повернутись на головну
        </button>
      </div>
    );
  }

  const itemsWithDetails: CartItem[] = order.data.flowers.map((item) => ({
    _id: item.flowerId._id,
    name: item.flowerId.name,
    price: item.flowerId.price,
    quantity: item.quantity,
    image: item.flowerId.image,
  }));

  const { customer, _id, status } = order.data;

  return (
    <div className="summary-container">
      <h1>Дякуємо за ваше замовлення!</h1>
      <p>
        <strong>Номер замовлення:</strong> {_id}
      </p>
      <p>
        <strong>Статус:</strong> {status}
      </p>
      <p>
        <strong>Ім'я:</strong> {customer.name}
      </p>
      <p>
        <strong>Email:</strong> {customer.email}
      </p>
      <p>
        <strong>Телефон:</strong> {customer.phone}
      </p>
      <p>
        <strong>Адреса доставки:</strong> {customer.address}
      </p>
      <OrderSummary
        items={itemsWithDetails}
        totalPrice={order.data.totalPrice}
      />
      <button className="btn btn-primary" onClick={onGoHome}>
        Повернутись на головну
      </button>
    </div>
  );
};

export default OrderSummaryPage;
