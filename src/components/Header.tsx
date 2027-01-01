interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

export default function Header({ cartCount, onOpenCart }: HeaderProps) {
  return (
    <header className="topbar">
      <div className="wrap topbar-in">
        <a className="logo bebas" href="#inicio" aria-label="Burger House — início">
          <span className="mark">🍔</span>
          BURGER<em>HOUSE</em>
        </a>
        <span className="react-tag">Feito com React</span>
        <nav className="nav" aria-label="Navegação principal">
          <a href="#cardapio">Cardápio</a>
          <a href="#destaque">Destaque</a>
          <a href="#como-funciona">Como funciona</a>
          <a href="#visite">Visite</a>
        </nav>
        <button type="button" className="cart-btn" onClick={onOpenCart} aria-label="Abrir sacola">
          🛍️ Sacola <span className="cart-count">{cartCount}</span>
        </button>
      </div>
    </header>
  );
}
