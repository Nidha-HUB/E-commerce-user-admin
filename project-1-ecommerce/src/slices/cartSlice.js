import { createSlice } from "@reduxjs/toolkit";

// GET CART DATA FROM LOCALSTORAGE
const savedCart = localStorage.getItem("cart");

const initialState = {
  cart: savedCart ? JSON.parse(savedCart) : [],
};

const cartSlice = createSlice({
  name: "cart",

  initialState,

  reducers: {

    // ADD PRODUCT TO CART
    addToCart: (state, action) => {
      const product = action.payload;

      const stock = Number(product.stock) || 0;
      const requestedQuantity = Number(product.quantity) || 1;

      // CHECK STOCK
      if (stock <= 0) return;

      const existingProduct = state.cart.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        // DO NOT EXCEED AVAILABLE STOCK
        existingProduct.quantity = Math.min(
          existingProduct.quantity + requestedQuantity,
          stock
        );
      } else {
        // ADD NEW PRODUCT WITH SELECTED QUANTITY
        state.cart.push({
          ...product,
          quantity: Math.min(requestedQuantity, stock),
        });
      }
    },

    // INCREASE QUANTITY
    increaseQuantity: (state, action) => {
      const product = state.cart.find(
        (item) => item.id === action.payload
      );

      if (product && product.quantity < Number(product.stock)) {
        product.quantity += 1;
      }
    },

    // DECREASE QUANTITY
    decreaseQuantity: (state, action) => {
      const product = state.cart.find(
        (item) => item.id === action.payload
      );

      if (product && product.quantity > 1) {
        product.quantity -= 1;
      }
    },

    // REMOVE PRODUCT
    removeFromCart: (state, action) => {
      state.cart = state.cart.filter(
        (item) => item.id !== action.payload
      );
    },

    // CLEAR CART
    clearCart: (state) => {
      state.cart = [];
    },
  },
});

// EXPORT ACTIONS

export const {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;