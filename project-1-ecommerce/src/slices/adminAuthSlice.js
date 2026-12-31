import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { loginAdmin } from "../services/adminAuthServices";

// GET SAVED ADMIN
const savedAdmin = localStorage.getItem("loggedInAdmin");

// ADMIN LOGIN
export const adminLogin = createAsyncThunk(
  "adminAuth/login",
  async (adminData) => {
    const admin = await loginAdmin(adminData);

    // SAVE ADMIN SESSION
    localStorage.setItem(
      "loggedInAdmin",
      JSON.stringify(admin)
    );

    return admin;
  }
);

// INITIAL STATE
const initialState = {
  admin: savedAdmin ? JSON.parse(savedAdmin) : null,
  isAuthenticated: !!savedAdmin,
  loading: false,
  error: null,
};

// ADMIN AUTH SLICE
const adminAuthSlice = createSlice({
  name: "adminAuth",
  initialState,

  reducers: {
    adminLogout: (state) => {
      state.admin = null;
      state.isAuthenticated = false;
      state.error = null;

      localStorage.removeItem("loggedInAdmin");
    },
  },

  extraReducers: (builder) => {
    builder

      // LOGIN PENDING
      .addCase(adminLogin.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      // LOGIN SUCCESS
      .addCase(adminLogin.fulfilled, (state, action) => {
        state.loading = false;
        state.admin = action.payload;
        state.isAuthenticated = true;
      })

      // LOGIN FAILED
      .addCase(adminLogin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { adminLogout } = adminAuthSlice.actions;

export default adminAuthSlice.reducer;