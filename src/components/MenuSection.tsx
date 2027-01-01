import { useMemo, useState } from 'react';
import { MENU, type Category } from '../data/menu';
import ProductCard from './ProductCard';

type Filter = 'todos' | Category;

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'todos', label: 'Tudo' },
  { id: 'burgers', label: 'Burgers' },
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
    <section id="cardapio">
      <div className="wrap">
        <div className="sec-head">
          <h2 className="bebas">
            Nosso <em>cardápio</em>
          </h2>
          <p>
            Filtre por categoria ou busque pelo nome. Toque em adicionar e
            monte sua sacola — o total atualiza na hora.
          </p>
        </div>
        <div className="controls">
          <div className="chips" role="tablist" aria-label="Categorias do cardápio">
            {FILTERS.map((option) => (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={filter === option.id}
                className={`chip${filter === option.id ? ' on' : ''}`}
                onClick={() => setFilter(option.id)}
              >
                {option.label}
              </button>
            ))}
          </div>
          <label className="search">
            🔎
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Buscar no cardápio…"
              aria-label="Buscar no cardápio"
            />
          </label>
        </div>
        <div className="grid">
          {items.length > 0 ? (
            items.map((item) => (
              <ProductCard
                key={item.id}
                item={item}
                quantity={cart[item.id] ?? 0}
                onAdd={onAdd}
              />
            ))
          ) : (
            <div className="empty">
              <b>Nada por aqui 😕</b>
              Não achamos “{search}” nessa categoria. Tente outro nome ou limpe a busca.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
