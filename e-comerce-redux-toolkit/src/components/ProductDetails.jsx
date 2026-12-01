import { useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice.jsx";

function ProductDetails({ product, onBack }) {
  const dispatch = useDispatch();
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    dispatch(addToCart({ product, quantity }));
    setQuantity(1);
  };

  return (
    <section className="details-page">
      <button onClick={onBack}>← Back to Collection</button>

      <div className="details-container">
        <div className="details-image">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="details-info">
          <p>{product.category}</p>
          <h1>{product.title}</h1>

          <h2>₹{product.price}</h2>

          <p>{product.description}</p>

          <div className="quantity-control">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
            >
              -
            </button>

            <span>{quantity}</span>

            <button onClick={() => setQuantity(quantity + 1)}>
              +
            </button>
          </div>

          <h3>Total: ₹{(product.price * quantity).toFixed(2)}</h3>

          <button onClick={handleAddToCart}>
            ADD TO CART
          </button>
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;
