import { useEffect, useState } from 'react';
import { getFlowers } from './services/apiService';
import './App.css';

interface Flower {
  _id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  shop: string;
}

function App() {
  const [flowers, setFlowers] = useState<Flower[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFlowers = async () => {
      try {
        const fetchedFlowers = await getFlowers();
        setFlowers(fetchedFlowers);
      } catch (err) {
        setError('Failed to fetch flowers. Please check your backend connection.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchFlowers();
  }, []);

  if (loading) {
    return <div>Завантаження квітів...</div>;
  }

  if (error) {
    return <div>Помилка: {error}</div>;
  }

  return (
    <div className="container">
      <h1>Наші Квіти</h1>
      <div className="flower-list">
        {flowers.map((flower) => (
          <div key={flower._id} className="flower-card">
            <img src={flower.image} alt={flower.name} className="flower-image" />
            <h2>{flower.name}</h2>
            <p>{flower.description}</p>
            <p>Ціна: {flower.price} грн</p>
            <p>Магазин: {flower.shop}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;