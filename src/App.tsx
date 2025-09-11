import './App.css';
import { useState } from 'react';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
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

  const renderPage = () => {
    switch (currentPage) {
      case 'shop':
        return <FlowerShop onAddToCart={addToCart} />;
      case 'cart':
        return (
          <CartPage
            cartItems={cartItems}
            onCheckout={() => setCurrentPage('checkout')}
          />
        );
      case 'checkout':
        return (
          <CheckoutPage
            cartItems={cartItems}
            onOrderSubmit={handleOrderSubmit}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="app-container">
      <Header onNavigate={setCurrentPage} cartItemCount={cartItems.length} />
      <main className="main-content">{renderPage()}</main>
      <Footer />
    </div>
  );
}

export default App;
