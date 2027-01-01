import { useMemo, useState } from 'react';
import { MENU, type Category } from '../data/menu';
import ProductCard from './ProductCard';

type Filter = 'todos' | Category;

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'burgers', label: 'Hambúrgueres' },
  { id: 'bebidas', label: 'Bebidas' },
];

interface MenuSectionProps {
  cart: Record<string, number>;
  onAdd: (id: string) => void;
}

export default function MenuSection({ cart, onAdd }: MenuSectionProps) {
  const [filter, setFilter] = useState<Filter>('todos');
  const [search, setSearch] = useState('');

  const items = useMemo(() => {
    const query = search.trim().toLowerCase();
    return MENU.filter((item) => {
      const matchesCategory = filter === 'todos' || item.category === filter;
      const matchesSearch =
        query === '' ||
        `${item.name} ${item.description}`.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [filter, search]);

  return (
    <section className="section" id="cardapio">
      <div className="section-heading">
        <p className="eyebrow">Cardápio</p>
        <h2>
          Conheça nosso <span className="highlight">cardápio</span>
        </h2>
        <p>Toque em adicionar e monte seu pedido. O carrinho fica salvo aqui na página.</p>
      </div>

      <div className="menu-tools">
        <div className="filter-group" role="group" aria-label="Categorias do cardápio">
          {FILTERS.map((option) => (
            <button
              key={option.id}
              type="button"
              className={filter === option.id ? 'filter active' : 'filter'}
              onClick={() => setFilter(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>
        <label className="search-field">
          <span className="sr-only">Buscar no cardápio</span>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Buscar… tenta “bacon”"
          />
        </label>
      </div>

      {items.length > 0 ? (
        <div className="product-grid">
          {items.map((item) => (
            <ProductCard
              key={item.id}
              item={item}
              quantity={cart[item.id] ?? 0}
              onAdd={onAdd}
            />
          ))}
        </div>
      ) : (
        <p className="empty-state">Nada por aqui com esse nome. Tenta “bacon”.</p>
      )}
    </section>
  );
}
