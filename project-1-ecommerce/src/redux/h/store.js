
import { configureStore } from "@reduxjs/toolkit";

import productReducer from "../../slices/productSlice.js";
import cartReducer from "../../slices/cartSlice.js";
import wishlistReducer from "../../slices/wishlistSlice.js";
import Authreducer from "../../slices/authSlice.js"
import orderReducer from "../../slices/orderSlice.js"

const store = configureStore({

  reducer: {
    products: productReducer,
    cart: cartReducer,
    wishlist: wishlistReducer,
    auth:Authreducer,
    orders:orderReducer
  }

});

// SAVE CART AND WISHLIST TO LOCALSTORAGE

store.subscribe(() => {

  const state = store.getState();

  localStorage.setItem(
    "cart",
    JSON.stringify(state.cart.cart)
  );

  localStorage.setItem(
    "wishlist",
    JSON.stringify(state.wishlist.wishlist)
  );

});

export default store;
