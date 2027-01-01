import { formatPrice, type MenuItem } from '../data/menu';

interface ProductCardProps {
  item: MenuItem;
  quantity: number;
  onAdd: (id: string) => void;
}

export default function ProductCard({ item, quantity, onAdd }: ProductCardProps) {
  return (
    <article className="card">
      <div className="photo">
        <img src={item.image} alt={item.name} loading="lazy" />
        {item.badge && <span className="tag">{item.badge}</span>}
      </div>
      <div className="card-body">
        <h3>{item.name}</h3>
        <p>{item.description}</p>
        <div className="card-foot">
          <span className="price">{formatPrice(item.price)}</span>
          <button
            type="button"
            className={`add${quantity > 0 ? ' added' : ''}`}
            onClick={() => onAdd(item.id)}
            aria-label={`Adicionar ${item.name} à sacola`}
          >
            {quantity > 0 ? `✓ Na sacola (${quantity})` : '+ Adicionar'}
          </button>
        </div>
      </div>
    </article>
  );
}
