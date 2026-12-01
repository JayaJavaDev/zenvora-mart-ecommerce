function Header({ cartCount, onCartClick }) {
  return (
    <header className="header">
      <div className="header-container">

        <h1 className="logo">
          Zenvora<span>Mart</span>
        </h1>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#footer">About</a>
        </nav>

        <button className="cart-button" onClick={onCartClick}>
          🛒 Cart
          <span className="cart-count">{cartCount}</span>
        </button>

      </div>
    </header>
  );
}

export default Header;
