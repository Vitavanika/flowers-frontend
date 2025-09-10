import { useEffect, useState } from 'react';
import { getFlowers } from '../services/apiService';
import FlowerCard from '../components/FlowerCard';
import type { Flower } from '../types';

interface FlowerShopProps {
  onAddToCart: (flower: { _id: string; name: string; price: number }) => void;
}

const FlowerShop: React.FC<FlowerShopProps> = ({ onAddToCart }) => {
  const [flowers, setFlowers] = useState<Flower[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFlowers = async () => {
      try {
        const fetchedFlowers = await getFlowers();
        setFlowers(fetchedFlowers);
      } catch (err) {
        console.error(err);
        setError(
          "Не вдалося завантажити квіти. Будь ласка, перевірте з'єднання з бекендом.",
        );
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
      <h1>Наш Магазин Квітів</h1>
      <div className="flower-list">
        {flowers.map((flower) => (
          <FlowerCard key={flower._id} {...flower} onAddToCart={onAddToCart} />
        ))}
      </div>
    </div>
  );
};

export default FlowerShop;
