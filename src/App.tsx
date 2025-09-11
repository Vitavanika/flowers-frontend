import './App.css';
import { useState, useEffect } from 'react';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import FlowerShop from './pages/FlowerShopPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderSummaryPage from './pages/OrderSummaryPage';
import type { OrderResponseWithItems } from './pages/OrderSummaryPage';
import { createOrder } from './services/apiService';
import type { CartItem, OrderData, FlowerDetails, Page } from './types';

function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [currentPage, setCurrentPage] = useState<Page>('shop');
  const [lastOrder, setLastOrder] = useState<OrderResponseWithItems | null>(
    null,
  );

  useEffect(() => {
    const storedCart = localStorage.getItem('cartItems');
    if (storedCart) {
      setCartItems(JSON.parse(storedCart));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (flower: FlowerDetails) => {
    setCartItems((prevItems) => {
      const itemExists = prevItems.find((item) => item._id === flower._id);
      return itemExists
        ? prevItems.map((item) =>
            item._id === flower._id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          )
        : [...prevItems, { ...flower, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, newQuantity: number) => {
    setCartItems((prevItems) =>
      prevItems
        .map((item) =>
          item._id === id ? { ...item, quantity: newQuantity } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const removeFromCart = (id: string) => {
    setCartItems((prevItems) => prevItems.filter((item) => item._id !== id));
  };

  const clearCart = () => {
    if (window.confirm('Ви впевнені, що хочете очистити кошик?')) {
      setCartItems([]);
    }
  };

  const handleOrderSubmit = async (orderData: OrderData) => {
    try {
      const response = await createOrder(orderData);
      alert('Замовлення успішно оформлено!');
      setLastOrder(response as OrderResponseWithItems);
      setCartItems([]);
      setCurrentPage('summary');
    } catch (error) {
      console.error('Error creating order:', error);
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
            onCheckout={() => {
              if (cartItems.length === 0) {
                alert('Ваш кошик порожній!');
                return;
              }
              setCurrentPage('checkout');
            }}
            updateQuantity={updateQuantity}
            removeFromCart={removeFromCart}
            clearCart={clearCart}
          />
        );
      case 'checkout':
        return (
          <CheckoutPage
            cartItems={cartItems}
            onOrderSubmit={handleOrderSubmit}
          />
        );
      case 'summary':
        return (
          <OrderSummaryPage
            order={lastOrder}
            onGoHome={() => setCurrentPage('shop')}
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
