import { CLOSE_HOUR, OPEN_HOUR, formatPrice } from '../data/menu';

const MARQUEE = [
  'Burger 160g',
  'Pão de fermentação natural',
  'Maionese da casa',
  'Pedido pelo WhatsApp',
  'Aberto das 18h às 22h',
];

export default function Hero() {
  const hour = new Date().getHours();
  const isOpen = hour >= OPEN_HOUR && hour < CLOSE_HOUR;

  return (
    <>
      <section className="hero" id="topo">
        <div className="hero-copy">
          <p className="status">
            <span className={`status-dot${isOpen ? ' open' : ''}`} />
            {isOpen
              ? 'Aberto agora · pedidos até às 22h'
              : 'Fechado agora · abrimos às 18h (Seg a Dom)'}
          </p>
          <h1>
            A melhor
            <br />
            <span className="highlight">hamburgueria</span>
            <br />
            <span className="outline">da cidade.</span>
          </h1>
          <p className="hero-text">
            Smash prensado na chapa, pão de fermentação natural e maionese da
            casa. Escolha no cardápio e envie o pedido pelo WhatsApp — sem
            cadastro, sem complicação.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#cardapio">
              Ver cardápio
            </a>
            <a className="button button-ghost" href="#como-pedir">
              Como pedir
            </a>
          </div>
          <dl className="hero-meta">
            <div>
              <dt>Av. Principal, 345</dt>
              <dd>Ribeirão Preto – SP</dd>
            </div>
            <div>
              <dt>18h às 22h</dt>
              <dd>Todos os dias</dd>
            </div>
            <div>
              <dt>Pedido no WhatsApp</dt>
              <dd>Direto, sem aplicativo</dd>
            </div>
          </dl>
        </div>
        <div className="hero-visual">
          <img src="/assets/hamb-1.png" alt="Hambúrguer Smash da Burger House" />
          <div className="price-sticker">
            <small>Smash a partir de</small>
            <strong>{formatPrice(18.9)}</strong>
          </div>
          <span className="hero-chip">Mais pedido</span>
        </div>
      </section>
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...MARQUEE, ...MARQUEE, ...MARQUEE, ...MARQUEE].map((word, index) => (
            <span key={index}>{word}</span>
          ))}
        </div>
      </div>
    </>
  );
}
