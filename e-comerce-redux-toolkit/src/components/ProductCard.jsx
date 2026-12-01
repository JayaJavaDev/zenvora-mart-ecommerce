import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice.jsx";

function ProductCard({ product }) {
  const dispatch = useDispatch();

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.title} />
        <span className="product-category">
          {product.category}
        </span>
      </div>

      <div className="product-details">
        <h3>{product.title}</h3>

        <div className="rating">
          ★ {product.rating.rate}
          <small> ({product.rating.count} reviews)</small>
        </div>

        <div className="product-bottom">
          <h4>₹{product.price.toLocaleString("en-IN")}</h4>

          <button
            className="add-button"
            onClick={() =>
              dispatch(addToCart({ product, quantity: 1 }))
            }
          >
            + Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
