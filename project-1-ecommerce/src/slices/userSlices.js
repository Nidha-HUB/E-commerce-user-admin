import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import {
  getUsers,
  updateUserStatus
} from "../services/userServices.js";

// FETCH USERS
export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async () => {
    const users = await getUsers();
    return users;
  }
);

// BLOCK / UNBLOCK USER
export const changeUserStatus = createAsyncThunk(
  "users/changeUserStatus",
  async ({ id, isBlocked }) => {
    const user = await updateUserStatus(id, isBlocked);
    return user;
  }
);

// INITIAL STATE
const initialState = {
  users: [],
  loading: false,
  error: null
};

// USER SLICE
const userSlice = createSlice({
  name: "users",
  initialState,

  reducers: {},

  extraReducers: (builder) => {

    // FETCH USERS

    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;

        state.users = action.payload.map((user) => ({
          ...user,
          isBlocked: user.isBlocked || false
        }));
      })

      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });


    // BLOCK / UNBLOCK USER

    builder
      .addCase(changeUserStatus.fulfilled, (state, action) => {

        const index = state.users.findIndex(
          (user) => user.id === action.payload.id
        );

        if (index !== -1) {
          state.users[index] = action.payload;
        }

      })

      .addCase(changeUserStatus.rejected, (state, action) => {
        state.error = action.error.message;
      });

  }
});

export default userSlice.reducer;
