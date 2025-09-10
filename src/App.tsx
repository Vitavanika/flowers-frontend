import './App.css';
import { useState } from 'react';
import FlowerShop from './pages/FlowerShopPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import { createOrder } from './services/apiService';
import type { CartItem, OrderData } from './types';

function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [currentPage, setCurrentPage] = useState<'shop' | 'cart' | 'checkout'>(
    'shop',
  );

  const addToCart = (flower: { _id: string; name: string; price: number }) => {
    setCartItems((prevItems) => {
      const itemExists = prevItems.find((item) => item._id === flower._id);
      if (itemExists) {
        return prevItems.map((item) =>
          item._id === flower._id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      } else {
        return [...prevItems, { ...flower, quantity: 1 }];
      }
    });
  };

  const handleOrderSubmit = async (orderData: OrderData) => {
    console.log('Дані, що відправляються на бекенд:', orderData);
    try {
      const response = await createOrder(orderData);
      console.log('Відповідь від бекенду:', response);
      alert('Замовлення успішно оформлено!');
      setCartItems([]);
      setCurrentPage('shop');
    } catch (error) {
      console.error('Помилка при оформленні замовлення:', error);
      alert('Не вдалося оформити замовлення. Спробуйте пізніше.');
    }
  };

  return (
    <>
      <header>
        <nav>
          <button onClick={() => setCurrentPage('shop')}>Магазин</button>
          <button onClick={() => setCurrentPage('cart')}>
            Кошик ({cartItems.length})
          </button>
          {cartItems.length > 0 && (
            <button onClick={() => setCurrentPage('checkout')}>
              Оформити замовлення
            </button>
          )}
        </nav>
      </header>
      <main>
        {currentPage === 'shop' && <FlowerShop onAddToCart={addToCart} />}
        {currentPage === 'cart' && (
          <CartPage
            cartItems={cartItems}
            onCheckout={() => setCurrentPage('checkout')}
          />
        )}
        {currentPage === 'checkout' && (
          <CheckoutPage
            cartItems={cartItems}
            onOrderSubmit={handleOrderSubmit}
          />
        )}
      </main>
      <footer></footer>
    </>
  );
}

export default App;
