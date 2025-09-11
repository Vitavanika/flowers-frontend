// Інтерфейс для даних про квітку
export interface Flower {
  _id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  shop: string;
}

// Інтерфейс для елемента в кошику
export interface CartItem {
  _id: string;
  name: string;
  price: number;
  quantity: number;
}

// Інтерфейс для даних клієнта
export interface CustomerData {
  name: string;
  email: string;
  phone: string;
  address: string;
}

// Інтерфейс для елемента замовлення
export interface OrderItem {
  flowerId: string;
  quantity: number;
}

// Інтерфейс для даних замовлення
export interface OrderData {
  flowers: OrderItem[];
  customer: CustomerData;
  totalPrice: number;
}

export type Page = 'shop' | 'cart' | 'checkout';
