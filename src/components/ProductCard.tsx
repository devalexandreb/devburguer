import { formatPrice, type MenuItem } from '../data/menu';

interface ProductCardProps {
  item: MenuItem;
  quantity: number;
  onAdd: (id: string) => void;
}

export default function ProductCard({ item, quantity, onAdd }: ProductCardProps) {
  return (
    <article className="product-card">
      <div className="product-image">
        <img src={item.image} alt={item.name} loading="lazy" />
        {item.badge && <span className="product-badge">{item.badge}</span>}
      </div>
      <div className="product-body">
        <h3>{item.name}</h3>
        <p>{item.description}</p>
        <div className="product-foot">
          <strong className="price">{formatPrice(item.price)}</strong>
          <button
            type="button"
            className="add-button"
            onClick={() => onAdd(item.id)}
            aria-label={`Adicionar ${item.name} ao carrinho`}
          >
            + Adicionar{quantity > 0 ? ` (${quantity})` : ''}
          </button>
        </div>
      </div>
    </article>
  );
}
