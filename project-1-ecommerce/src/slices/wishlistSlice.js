import { createSlice } from "@reduxjs/toolkit";

// GET WISHLIST DATA FROM LOCALSTORAGE

const savedWishlist = localStorage.getItem("wishlist");

const wishlistSlice = createSlice({

  name: "wishlist",

  initialState: {
    wishlist: savedWishlist ? JSON.parse(savedWishlist) : []
  },

  reducers: {

    // ADD TO WISHLIST

    addToWishlist: (state, action) => {

      const exists = state.wishlist.find(
        (item) => item.id === action.payload.id
      );

      if (!exists) {
        state.wishlist.push(action.payload);
      }

    },

    // REMOVE FROM WISHLIST

    removeFromWishlist: (state, action) => {

      state.wishlist = state.wishlist.filter(
        (item) => item.id !== action.payload
      );

    }

  }

});

// EXPORT ACTIONS

export const {
  addToWishlist,
  removeFromWishlist
} = wishlistSlice.actions;

export default wishlistSlice.reducer;