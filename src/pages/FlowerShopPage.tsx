import { useEffect, useState } from 'react';
import { getFlowers } from '../services/apiService';
import FlowerCard from '../components/FlowerCard/FlowerCard';
import type { Flower, FlowerDetails } from '../types';
import './FlowerShopPage.css';

interface FlowerShopProps {
  onAddToCart: (flower: FlowerDetails) => void;
}

type SortOption = 'name' | 'priceAsc' | 'priceDesc';

const FlowerShop: React.FC<FlowerShopProps> = ({ onAddToCart }) => {
  const [flowers, setFlowers] = useState<Flower[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>('name');
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerRow = 4;
  const rowsPerPage = 2;
  const itemsPerPage = itemsPerRow * rowsPerPage;

  useEffect(() => {
    const fetchFlowers = async () => {
      try {
        const fetchedFlowers = await getFlowers();
        setFlowers(fetchedFlowers);
      } catch (err) {
        console.error('Error fetching flowers:', err);
        setError("Не вдалося завантажити квіти. Перевірте з'єднання.");
      } finally {
        setLoading(false);
      }
    };

    fetchFlowers();
  }, []);

  const sortedFlowers = [...flowers].sort((a, b) => {
    switch (sortBy) {
      case 'priceAsc':
        return a.price - b.price;
      case 'priceDesc':
        return b.price - a.price;
      case 'name':
      default:
        return a.name.localeCompare(b.name);
    }
  });

  const totalPages = Math.ceil(sortedFlowers.length / itemsPerPage);
  const paginatedFlowers = sortedFlowers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );
  return (
    <div className="flower-shop-container">
      <div className="sort-controls">
        <label htmlFor="sort">Сортувати за:</label>
        <select
          id="sort"
          value={sortBy}
          onChange={(e) => {
            setSortBy(e.target.value as SortOption);
            setCurrentPage(1);
          }}
        >
          <option value="name">Назвою (А-Я)</option>
          <option value="priceAsc">Ціною ↑</option>
          <option value="priceDesc">Ціною ↓</option>
        </select>
      </div>

      {loading && <p>Завантаження квітів...</p>}
      {error && <p className="error-message">Помилка: {error}</p>}
      {!loading && flowers.length === 0 && (
        <p>Наразі немає доступних квітів.</p>
      )}

      <div className="flower-gallery">
        {paginatedFlowers.map((flower) => (
          <FlowerCard
            key={flower._id}
            flower={flower}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              className={`page-btn ${currentPage === i + 1 ? 'active' : ''}`}
              onClick={() => setCurrentPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default FlowerShop;
