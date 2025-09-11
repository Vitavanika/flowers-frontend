export interface Flower {
  _id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  shop: string;
}

export type FlowerDetails = Pick<Flower, '_id' | 'name' | 'price' | 'image'>;

export interface CartItem extends FlowerDetails {
  quantity: number;
}

export interface CustomerData {
  name: string;
  email: string;
  phone: string;
  address: string;
}

export interface OrderItem {
  flowerId: string;
  quantity: number;
}

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'shipped'
  | 'delivered'
  | 'cancelled';

export interface OrderData {
  _id?: string;
  flowers: OrderItem[];
  customer: CustomerData;
  totalPrice: number;
  status?: OrderStatus;
}

export interface OrderResponse extends OrderData {
  _id: string;
}

export type Page = 'shop' | 'cart' | 'checkout' | 'summary';
