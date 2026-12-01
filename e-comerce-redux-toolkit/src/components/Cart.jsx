import { useDispatch, useSelector } from "react-redux";
import {
  selectCartItems,
  selectTotalPrice,
  increaseQuantity,
  decreaseQuantity,
  removeItem,
} from "../redux/cartSlice.jsx";

function Cart({ onContinueShopping }) {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const totalPrice = useSelector(selectTotalPrice);

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity, 0
  );

  return (
    <section className="cart-section">
      <div className="cart-heading">
        <h2>Your Shopping Cart</h2>
        <button className="continue-button" onClick={onContinueShopping}>
          Continue Shopping
        </button>
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <span>🛒</span>
          <h3>Your cart is empty</h3>
          <p>Add some products to your cart!</p>
          <button onClick={onContinueShopping}>Start Shopping</button>
        </div>
      ) : (
        <>
          <div className="cart-list">
            {cartItems.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.title} />

                <div className="cart-item-info">
                  <h3>{item.title}</h3>
                  <p>₹{item.price.toLocaleString("en-IN")}</p>

                  <button
                    className="remove-button"
                    onClick={() => dispatch(removeItem(item.id))}
                  >
                    Remove
                  </button>
                </div>

                <div className="quantity-control">
                  <button onClick={() => dispatch(decreaseQuantity(item.id))}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => dispatch(increaseQuantity(item.id))}>+</button>
                </div>

                <div className="item-total">
                  ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Order Summary</h3>

            <div className="summary-row">
              <span>Total Items</span>
              <span>{totalItems}</span>
            </div>

            <div className="summary-row total-row">
              <span>Total Price</span>
              <span>₹{totalPrice.toLocaleString("en-IN")}</span>
            </div>

            <button
              className="checkout-button"
              onClick={() => alert("Thank you for shopping with Zenvora Mart!")}
            >
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </section>
  );
}

export default Cart;
