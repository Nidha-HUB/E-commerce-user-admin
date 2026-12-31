import { configureStore } from "@reduxjs/toolkit";

import productReducer from "../../slices/productSlice.js";
import cartReducer, { setCart } from "../../slices/cartSlice.js";
import wishlistReducer, { setWishlist } from "../../slices/wishlistSlice.js";
import Authreducer from "../../slices/authSlice.js";
import orderReducer from "../../slices/orderSlice.js";
import adminAuthReducer from "../../slices/adminAuthSlice.js";
import userReducer from "../../slices/userSlices.js";

const store = configureStore({

  reducer: {
    products: productReducer,
    cart: cartReducer,
    wishlist: wishlistReducer,
    auth: Authreducer,
    orders: orderReducer,
    adminAuth: adminAuthReducer,
    users: userReducer,
  }

});


// GET CURRENT USER ID
let previousUserId = store.getState().auth.user?.id ?? null;

let isSwitchingUser = false;


// MERGE GUEST CART AND USER CART
const mergeCarts = (guestCart, userCart) => {

  const mergedCart = [...userCart];

  guestCart.forEach((guestProduct) => {

    const stock = Number(guestProduct.stock) || 0;

    if (stock <= 0) return;

    const existingProduct = mergedCart.find(
      (item) => item.id === guestProduct.id
    );

    if (existingProduct) {

      existingProduct.quantity = Math.min(
        Number(existingProduct.quantity) +
        Number(guestProduct.quantity),
        stock
      );

    } else {

      mergedCart.push({
        ...guestProduct,
        quantity: Math.min(
          Number(guestProduct.quantity) || 1,
          stock
        ),
      });

    }

  });

  return mergedCart;

};


// SAVE CART AND WISHLIST
store.subscribe(() => {

  if (isSwitchingUser) return;

  const state = store.getState();

  const currentUserId = state.auth.user?.id ?? null;


  // CHECK USER CHANGE
  if (currentUserId !== previousUserId) {

    // KEEP PREVIOUS USER ID
    const oldUserId = previousUserId;


    // SAVE PREVIOUS USER DATA
    if (oldUserId !== null) {

      localStorage.setItem(
        `cart_${oldUserId}`,
        JSON.stringify(state.cart.cart)
      );

      localStorage.setItem(
        `wishlist_${oldUserId}`,
        JSON.stringify(state.wishlist.wishlist)
      );

    }


    // UPDATE USER ID
    previousUserId = currentUserId;

    isSwitchingUser = true;




    // login time aa user nte cart il ille kanikkaan
    if (currentUserId !== null) {

      // GET EXISTING USER CART
      const savedCart = localStorage.getItem(
        `cart_${currentUserId}`
      );

      const userCart = savedCart
        ? JSON.parse(savedCart)
        : [];




      // GET GUEST CART ayirikkum
      const savedGuestCart = oldUserId === null
        ? localStorage.getItem("guestCart")
        : null;

       const guestCart = oldUserId === null
        ? state.cart.cart
        : [];

      
      // MERGE BOTH CARTS
      const mergedCart = mergeCarts(
        guestCart.length > 0 ? guestCart : (savedGuestCart ? JSON.parse(savedGuestCart) : []),
        userCart
      );


      // LOAD MERGED CART tredux stork aykn
      store.dispatch(setCart(mergedCart));


      // SAVE MERGED CART
      localStorage.setItem(
        `cart_${currentUserId}`,
        JSON.stringify(mergedCart)
      );


      // REMOVE GUEST CART AFTER MERGING oky
      localStorage.removeItem("guestCart");


      // LOAD USER WISHLIST
      const savedWishlist = localStorage.getItem(
        `wishlist_${currentUserId}`
      );

      store.dispatch(
        setWishlist(savedWishlist ? JSON.parse(savedWishlist) : [])
      );

    } else {

      // LOGOUT - CLEAR CURRENT CART AND WISHLIST
      store.dispatch(setCart([]));

      store.dispatch(setWishlist([]));

    }


    isSwitchingUser = false;

    return;

  }


  // SAVE CURRENT USER DATA
  if (currentUserId !== null) {

    localStorage.setItem(
      `cart_${currentUserId}`,
      JSON.stringify(state.cart.cart)
    );

    localStorage.setItem(
      `wishlist_${currentUserId}`,
      JSON.stringify(state.wishlist.wishlist)
    );

  } else {

    // SAVE GUEST CART
    localStorage.setItem(
      "guestCart",
      JSON.stringify(state.cart.cart)
    );

  }

});


export default store;