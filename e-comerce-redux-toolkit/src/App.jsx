import { useState } from "react";
import { useSelector } from "react-redux";

import { selectTotalQuantity } from "./redux/cartSlice.jsx";

import Header from "./components/Header.jsx";
import Banner from "./components/Banner.jsx";
import Cart from "./components/Cart.jsx";
import ProductContainer from "./components/productcontainer.jsx";

import productsData from "./data/productsData.json";
import "./App.css";

function App() {
  const [showCart, setShowCart] = useState(false);

  const totalQuantity = useSelector(selectTotalQuantity);

  return (
    <div className="app">
      <Header
        cartCount={totalQuantity}
        onCartClick={() => setShowCart(!showCart)}
      />

      {!showCart && <Banner />}

      <main className="main-container">
        {showCart ? (
          <Cart onContinueShopping={() => setShowCart(false)} />
        ) : (
          <ProductContainer products={productsData.products} />
        )}
      </main>

      <footer className="footer" id="footer">
        <p>© 2026 Zenvora Mart. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
