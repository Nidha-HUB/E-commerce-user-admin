import { createSlice } from "@reduxjs/toolkit";

// GET CURRENT USER ID
const savedUser = localStorage.getItem("loggedInUser");
const userId = savedUser ? JSON.parse(savedUser)?.id : null;

// GET CART DATA
const savedCart = userId
  ? localStorage.getItem(`cart_${userId}`)
  : localStorage.getItem("guestCart");

// INITIAL STATE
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

      if (stock <= 0) return;

      const existingProduct = state.cart.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        existingProduct.quantity = Math.min(
          existingProduct.quantity + requestedQuantity,
          stock
        );
      } else {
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

    // LOAD CART
    setCart: (state, action) => {
      state.cart = action.payload;
    },
  },
});

export const {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
  setCart,
} = cartSlice.actions;

export default cartSlice.reducer;