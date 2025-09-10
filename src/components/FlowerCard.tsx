import type { FC } from 'react';
import type { Flower } from '../types';

interface FlowerCardProps extends Flower {
  onAddToCart: (flower: { _id: string; name: string; price: number }) => void;
}

const FlowerCard: FC<FlowerCardProps> = ({
  _id,
  name,
  description,
  price,
  image,
  shop,
  onAddToCart,
}) => {
  const handleAddToCart = () => {
    onAddToCart({ _id, name, price });
  };

  return (
    <div className="flower-card">
      <img src={image} alt={name} className="flower-image" />
      <div className="flower-details">
        <h2>{name}</h2>
        <p>{description}</p>
        <p>Ціна: {price} грн</p>
        <p>Магазин: {shop}</p>
        <button onClick={handleAddToCart} className="add-to-cart-btn">
          Додати в кошик
        </button>
      </div>
    </div>
  );
};

export default FlowerCard;
