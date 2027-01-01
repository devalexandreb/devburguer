import { useEffect, useMemo, useState } from 'react';
import CartDrawer, { type CartEntry } from './components/CartDrawer';
import Header from './components/Header';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import { CLOSE_HOUR, MENU, OPEN_HOUR, formatPrice } from './data/menu';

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

  function addToCart(id: string) {
    setCart((current) => ({ ...current, [id]: (current[id] ?? 0) + 1 }));
    const item = MENU.find((menuItem) => menuItem.id === id);
    if (item) setNotice(`${item.name} adicionado ao carrinho`);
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
    <>
      <Header cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />
      <main>
        <Hero />
        <MenuSection cart={cart} onAdd={addToCart} />

        <section className="section steps-section" id="como-pedir">
          <div className="section-heading">
            <p className="eyebrow">Como pedir</p>
            <h2>
              Pedir é <span className="highlight">fácil</span>
            </h2>
          </div>
          <div className="steps-grid">
            <article className="step">
              <span className="step-number">01</span>
              <h3>Escolha no cardápio</h3>
              <p>Veja os hambúrgueres e bebidas e toque em adicionar.</p>
            </article>
            <article className="step">
              <span className="step-number">02</span>
              <h3>Monte o carrinho</h3>
              <p>
                Ajuste as quantidades, confira o total e preencha nome e
                endereço de entrega.
              </p>
            </article>
            <article className="step">
              <span className="step-number">03</span>
              <h3>Envie pelo WhatsApp</h3>
              <p>
                O pedido chega formatado na conversa da loja. É só confirmar e
                aguardar.
              </p>
            </article>
          </div>
        </section>

        <section className="section visit-section" id="visite">
          <article className="visit-card">
            <h3>Passa aqui ou pede de casa</h3>
            <p>
              Estamos na <strong>Av. Principal, 345 — Ribeirão Preto/SP</strong>.
              Retirada no balcão ou entrega pelo WhatsApp, todos os dias no
              jantar.
            </p>
          </article>
          <article className="visit-card">
            <h3>Horário de funcionamento</h3>
            <p>
              Segunda a domingo, das 18h às 22h.{' '}
              <strong className={isOpen ? 'open-text' : 'closed-text'}>
                {isOpen ? 'Aberto agora.' : 'Fechado agora.'}
              </strong>
            </p>
          </article>
        </section>
      </main>

      <footer className="site-footer">
        <div>
          <a className="brand footer-brand" href="#topo">
            <span className="brand-mark">BH</span>
            <span className="brand-name">
              Burger <em>House</em>
            </span>
          </a>
          <p>
            Av. Principal, 345 — Ribeirão Preto – SP
            <br />
            Seg a Dom, das 18h às 22h
          </p>
        </div>
        <div className="footer-links">
          <a href="#cardapio">Cardápio</a>
          <a href="#como-pedir">Como pedir</a>
          <a href="#visite">Visite</a>
        </div>
        <p className="credit">Site criado por Alexandre. © 2026 Alexandre.</p>
      </footer>

      {cartCount > 0 && !cartOpen && (
        <button
          type="button"
          className="floating-cart"
          onClick={() => setCartOpen(true)}
        >
          <span>
            Ver carrinho ({cartCount} {cartCount === 1 ? 'item' : 'itens'})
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

      {notice && (
        <div className="toast" role="status">
          {notice}
        </div>
      )}
    </>
  );
}
