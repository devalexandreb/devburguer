interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

export default function Header({ cartCount, onOpenCart }: HeaderProps) {
  return (
    <header className="site-header">
      <a className="brand" href="#topo" aria-label="Burger House — início">
        <span className="brand-mark">BH</span>
        <span className="brand-name">
          Burger <em>House</em>
        </span>
      </a>
      <nav className="site-nav" aria-label="Navegação principal">
        <a href="#cardapio">Cardápio</a>
        <a href="#como-pedir">Como pedir</a>
        <a href="#visite">Visite</a>
      </nav>
      <button type="button" className="cart-button" onClick={onOpenCart}>
        Carrinho
        {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
      </button>
    </header>
  );
}
