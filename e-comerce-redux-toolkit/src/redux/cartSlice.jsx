import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    cartItems: [],
  },

  reducers: {
    addToCart: (state, action) => {
      const { product, quantity } = action.payload;

      const item = state.cartItems.find(
        (item) => item.id === product.id
      );

      if (item) {
        item.quantity += quantity;
      } else {
        state.cartItems.push({ ...product, quantity });
      }
    },

    increaseQuantity: (state, action) => {
      const item = state.cartItems.find(
        (item) => item.id === action.payload
      );
      if (item) item.quantity++;
    },

    decreaseQuantity: (state, action) => {
      const item = state.cartItems.find(
        (item) => item.id === action.payload
      );
      if (item) item.quantity--;

      state.cartItems = state.cartItems.filter(
        (item) => item.quantity > 0
      );
    },

    removeItem: (state, action) => {
      state.cartItems = state.cartItems.filter(
        (item) => item.id !== action.payload
      );
    },
  },
});

export const {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeItem,
} = cartSlice.actions;

export const selectCartItems = (state) => state.cart.cartItems;

export const selectTotalPrice = (state) =>
  state.cart.cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

export const selectTotalQuantity = (state) =>
  state.cart.cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

export default cartSlice.reducer;
