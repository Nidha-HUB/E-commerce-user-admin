import { createSlice } from "@reduxjs/toolkit";

// GET CURRENT USER ID
const savedUser = localStorage.getItem("loggedInUser");
const userId = savedUser ? JSON.parse(savedUser)?.id : null;

// GET WISHLIST DATA FOR LOGGED-IN USER
const savedWishlist = userId
  ? localStorage.getItem(`wishlist_${userId}`)
  : null;

const wishlistSlice = createSlice({

  name: "wishlist",

  initialState: {
    wishlist: savedWishlist ? JSON.parse(savedWishlist) : [],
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
    },

    // LOAD USER WISHLIST
    setWishlist: (state, action) => {
      state.wishlist = action.payload;
    },
  },
});

export const {
  addToWishlist,
  removeFromWishlist,
  setWishlist,
} = wishlistSlice.actions;

export default wishlistSlice.reducer;