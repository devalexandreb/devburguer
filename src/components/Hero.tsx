import { CLOSE_HOUR, MENU, OPEN_HOUR, formatPrice } from '../data/menu';

const MARQUEE = [
  'Smash na chapa',
  'Blend 160g',
  'Molho da casa',
  'Pedido pelo WhatsApp',
  'Pão de fermentação natural',
  'Queijo derretido',
];

export default function Hero() {
  const hour = new Date().getHours();
  const isOpen = hour >= OPEN_HOUR && hour < CLOSE_HOUR;
  const smash = MENU[0];

  return (
    <>
      <div className="hero" id="inicio">
        <div className="wrap hero-in">
          <div>
            <span className="kicker">🔥 Smash prensado na chapa, na hora do pedido</span>
            <h1 className="bebas">
              Burger
              <br />
              <span className="red">de verdade,</span>
              <br />
              <span className="mustard">sem frescura.</span>
            </h1>
            <p className="lead">
              Blend 160g, queijo derretendo e maionese da casa no pão de
              fermentação natural. Peça, monte sua sacola e envie pelo
              WhatsApp — sem cadastro, sem complicação.
            </p>
            <div className="hero-ctas">
              <a className="btn btn-red" href="#cardapio">Ver o cardápio ↓</a>
              <a className="btn btn-ghost" href="#destaque">Destaque da casa</a>
            </div>
            <div className="hero-stats">
              <div><b>18h–22h</b><span>todos os dias</span></div>
              <div><b>160g</b><span>de blend na chapa</span></div>
              <div><b>WhatsApp</b><span>pedido direto, sem app</span></div>
            </div>
          </div>
          <div className="hero-photo">
            <img src="/assets/hamb-1.png" alt="Hambúrguer Smash da Burger House" />
            <div className="open-badge">
              <span className={`dot${isOpen ? '' : ' closed'}`} />
              {isOpen ? 'Aberto agora · até 22h' : 'Fechado agora · abre às 18h'}
            </div>
            <div className="price-badge">
              <small>{smash.name}</small>
              <b>{formatPrice(smash.price)}</b>
            </div>
          </div>
        </div>
      </div>
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track bebas">
          {[0, 1].map((row) => (
            <span key={row}>
              {MARQUEE.map((item) => (
                <span key={item}>{item} <i>★</i></span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
