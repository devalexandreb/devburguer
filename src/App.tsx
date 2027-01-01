import { useEffect, useMemo, useState } from 'react';
import CartDrawer, { type CartEntry } from './components/CartDrawer';
import Header from './components/Header';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import { CLOSE_HOUR, MENU, OPEN_HOUR, formatPrice } from './data/menu';

const STEPS = [
  {
    n: '01',
    t: 'Monte sua sacola',
    d: 'Escolha burgers e bebidas no cardápio. O total é calculado automaticamente.',
  },
  {
    n: '02',
    t: 'A gente prepara na hora',
    d: 'Seu burger só vai pra chapa quando o pedido chega. Nada de lanche esperando.',
  },
  {
    n: '03',
    t: 'Envie pelo WhatsApp',
    d: 'Preencha nome e endereço, confira o total e envie. A taxa de entrega é combinada na conversa.',
  },
];

export default function App() {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(''), 3600);
    return () => window.clearTimeout(timer);
  }, [notice]);

  useEffect(() => {
    document.body.style.overflow = cartOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [cartOpen]);

  const entries: CartEntry[] = useMemo(
    () =>
      MENU.filter((item) => (cart[item.id] ?? 0) > 0).map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: cart[item.id],
      })),
    [cart],
  );

  const cartCount = entries.reduce((sum, entry) => sum + entry.quantity, 0);
  const total = entries.reduce(
    (sum, entry) => sum + entry.price * entry.quantity,
    0,
  );
  const hour = new Date().getHours();
  const isOpen = hour >= OPEN_HOUR && hour < CLOSE_HOUR;
  const destaque = MENU.find((item) => item.id === 'tudo') ?? MENU[0];

  function addToCart(id: string) {
    setCart((current) => ({ ...current, [id]: (current[id] ?? 0) + 1 }));
    const item = MENU.find((menuItem) => menuItem.id === id);
    if (item) setNotice(`${item.name} na sacola`);
  }

  function changeQuantity(id: string, quantity: number) {
    setCart((current) => {
      const next = { ...current };
      if (quantity <= 0) delete next[id];
      else next[id] = quantity;
      return next;
    });
  }

  return (
    <div>
      <Header cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />
      <main>
        <Hero />
        <MenuSection cart={cart} onAdd={addToCart} />

        <section id="destaque" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="combo">
              <img src={destaque.image} alt={destaque.name} loading="lazy" />
              <div className="combo-body">
                <span className="kicker">★ Destaque da casa</span>
                <h3 className="bebas">{destaque.name}</h3>
                <p>{destaque.description}</p>
                <div className="combo-price">
                  <span className="now">{formatPrice(destaque.price)}</span>
                  <button
                    type="button"
                    className="btn btn-red"
                    onClick={() => addToCart(destaque.id)}
                  >
                    Quero esse
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="como-funciona" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="sec-head">
              <h2 className="bebas">
                Como <em>funciona</em>
              </h2>
              <p>Do clique à primeira mordida em três passos, sem complicação.</p>
            </div>
            <div className="steps">
              {STEPS.map((step) => (
                <div className="step" key={step.n}>
                  <div className="num bebas">{step.n}</div>
                  <h3>{step.t}</h3>
                  <p>{step.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="info-band" id="visite">
          <div className="wrap info-grid">
            <div>
              <h3 className="bebas">
                Onde <em>estamos</em>
              </h3>
              <p>
                Av. Principal, 345
                <br />
                Ribeirão Preto/SP
                <br />
                Retirada no balcão ou entrega pelo WhatsApp.
              </p>
            </div>
            <div>
              <h3 className="bebas">Horários</h3>
              <ul>
                <li>
                  <span>Segunda a domingo</span>
                  <b>18h – 22h</b>
                </li>
                <li>
                  <span>Agora</span>
                  <b>{isOpen ? 'Aberto' : 'Fechado'}</b>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="bebas">
                Peça <em>direto</em>
              </h3>
              <p>
                Monte a sacola no cardápio e envie o pedido pelo WhatsApp.
                Aceitamos Pix, cartão na entrega e dinheiro.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap foot-in">
          <div>
            <div className="logo bebas">
              <span className="mark">🍔</span>
              BURGER<em>HOUSE</em>
            </div>
            <p style={{ marginTop: 10 }}>
              Av. Principal, 345 — Ribeirão Preto/SP
              <br />
              Seg a Dom, das 18h às 22h
            </p>
          </div>
          <p className="credit">
            Site criado por <b>Alexandre</b>. © 2026 Alexandre.
          </p>
        </div>
      </footer>

      {cartCount > 0 && !cartOpen && !notice && (
        <button
          type="button"
          className="floating-cart"
          onClick={() => setCartOpen(true)}
        >
          <span>
            Ver sacola ({cartCount} {cartCount === 1 ? 'item' : 'itens'})
          </span>
          <strong>{formatPrice(total)}</strong>
        </button>
      )}

      <CartDrawer
        open={cartOpen}
        entries={entries}
        total={total}
        onClose={() => setCartOpen(false)}
        onChangeQuantity={changeQuantity}
        onNotice={setNotice}
      />

      <div className={`toast${notice ? ' on' : ''}`} role="status">
        <i>✓</i> {notice}
        {notice && (
          <button
            type="button"
            onClick={() => {
              setNotice('');
              setCartOpen(true);
            }}
          >
            Ver sacola
          </button>
        )}
      </div>
    </div>
  );
}
