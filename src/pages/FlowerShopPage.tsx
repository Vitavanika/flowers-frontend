import { useEffect, useState } from 'react';
import { getFlowers } from '../services/apiService';
import FlowerCard from '../components/FlowerCard/FlowerCard';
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
    <div className="flower-shop-container">
      <h1>Квітковий магазин</h1>
      {loading && <p>Завантаження квітів...</p>}
      {error && <p>Помилка завантаження: {error}</p>}
      {flowers.length > 0 && (
        <div className="flower-gallery">
          {flowers.map((flower) => (
            <FlowerCard
              key={flower._id}
              flower={flower}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default FlowerShop;
