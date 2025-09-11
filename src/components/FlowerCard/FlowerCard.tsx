import type { FC } from 'react';
import type { Flower } from '../../types';
import './FlowerCard.css';

interface FlowerCardProps {
  flower: Flower;
  onAddToCart: (flower: Flower) => void;
}

const FlowerCard: FC<FlowerCardProps> = ({ flower, onAddToCart }) => {
  return (
    <div className="flower-card">
      <div className="flower-image-container">
        <img src={flower.image} alt={flower.name} className="flower-image" />
      </div>
      <div className="flower-content-container">
        <h3>{flower.name}</h3>
        <p className="flower-description">{flower.description}</p>
        <p className="flower-price">{flower.price.toFixed(2)} грн</p>
      </div>
      <button className="add-to-cart-btn" onClick={() => onAddToCart(flower)}>
        Додати до кошика
      </button>
    </div>
  );
};

export default FlowerCard;
