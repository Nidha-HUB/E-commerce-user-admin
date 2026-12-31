import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { registerUser, loginUser } from "../services/authServices";

// GET SAVED USER
const savedUser = localStorage.getItem("loggedInUser");

// REGISTER
export const register = createAsyncThunk(
  "auth/register",
  async (userData) => {
    const user = await registerUser(userData);
    return user;
  }
);

// LOGIN
export const login = createAsyncThunk(
  "auth/login",
  async (userData) => {
    const user = await loginUser(userData);

    const safeUser = {
      id: user.id,
      name: user.name,
      email: user.email,
    };

    localStorage.setItem(
      "loggedInUser",
      JSON.stringify(safeUser)
    );

    return safeUser;
  }
);

// INITIAL STATE
const initialState = {
  user: savedUser ? JSON.parse(savedUser) : null,
  isAuthenticated: !!savedUser,
  loading: false,
  error: null,

  cartMessage: "",
};

// AUTH SLICE
const authSlice = createSlice({

  name: "auth",

  initialState,

  reducers: {

    // LOGOUT
    logout: (state) => {

      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
      state.cartMessage = "";

      localStorage.removeItem("loggedInUser");

    },

    // SET CART MESSAGE
    setCartMessage: (state, action) => {

      state.cartMessage = action.payload;

    },

    // CLEAR CART MESSAGE
    clearCartMessage: (state) => {

      state.cartMessage = "";

    },

  },

  extraReducers: (builder) => {

    builder

      // REGISTER PENDING
      .addCase(register.pending, (state) => {

        state.loading = true;
        state.error = null;

      })

      // REGISTER SUCCESS
      .addCase(register.fulfilled, (state) => {

        state.loading = false; 
          // automativcally not loginm

      })

      // REGISTER ERROR
      .addCase(register.rejected, (state, action) => {

        state.loading = false;
        state.error = action.error.message;

      })

      // LOGIN PENDING
      .addCase(login.pending, (state) => {

        state.loading = true;
        state.error = null;
        state.cartMessage = "";

      })

      // LOGIN SUCCESS
      .addCase(login.fulfilled, (state, action) => {

        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = true;

        // CHECK GUEST CART
        const guestCart = localStorage.getItem("guestCart");

        if (guestCart) {

          const products = JSON.parse(guestCart);

          if (products.length > 0) {

            state.cartMessage =
              "Your guest cart products have been successfully added to your cart!";

          }

        }

      })

      // LOGIN ERROR
      .addCase(login.rejected, (state, action) => {

        state.loading = false;
        state.error = action.error.message;

      });

  },

});

// EXPORT ACTIONS
export const {
  logout,
  setCartMessage,
  clearCartMessage
} = authSlice.actions;

export default authSlice.reducer;