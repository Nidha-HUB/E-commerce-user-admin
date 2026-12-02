import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { updateProductStock } from "./productSlice";

const API_URL = "http://localhost:3000/orders";
const PRODUCTS_URL = "http://localhost:3000/products";

// FETCH ORDERS
export const fetchOrders = createAsyncThunk(
  "orders/fetchOrders",
  async () => {
    const response = await axios.get(API_URL);
    return response.data;
  }
);

// PLACE ORDER + UPDATE STOCK
export const placeOrder = createAsyncThunk(
  "orders/placeOrder",

  async (orderData, { rejectWithValue, dispatch }) => {

    const updatedProducts = [];

    const patchedProducts = [];

    try {

      // STEP 1: CHECK PRODUCT STOCK

      for (const item of orderData.items) {

        const response = await axios.get(
          `${PRODUCTS_URL}/${item.id}`
        );

        const product = response.data;

        if (product.stock < item.quantity) {

          throw new Error(
            `${product.name} has only ${product.stock} items available`
          );

        }

        updatedProducts.push({

          id: product.id,

          name: product.name,

          oldStock: product.stock,

          newStock: product.stock - item.quantity,

        });

      }

      // STEP 2: UPDATE PRODUCT STOCK

      for (const product of updatedProducts) {

        await axios.patch(
          `${PRODUCTS_URL}/${product.id}`,
          {
            stock: product.newStock
          }
        );

        patchedProducts.push(product);

      }

      // STEP 3: SAVE ORDER

      const response = await axios.post(
        API_URL,
        orderData
      );

      // STEP 4: UPDATE REDUX PRODUCT STATE

      for (const product of updatedProducts) {

        dispatch(
          updateProductStock({
            id: product.id,
            stock: product.newStock
          })
        );

      }

      console.log("ORDER SUCCESS:", response.data);

      console.log("UPDATED STOCK:", updatedProducts);

      return response.data;

    } catch (error) {

      console.log("ORDER ERROR:", error);

      // STEP 5: ROLLBACK STOCK IF ORDER FAILS

      for (const product of patchedProducts) {

        try {

          await axios.patch(
            `${PRODUCTS_URL}/${product.id}`,
            {
              stock: product.oldStock
            }
          );

        } catch (rollbackError) {

          console.error(
            "Stock rollback failed:",
            rollbackError
          );

        }

      }

      return rejectWithValue(
        error.response?.data?.message ||
        error.message ||
        "Unable to place order"
      );

    }

  }

);

const orderSlice = createSlice({

  name: "orders",

  initialState: {
    orders: [],
    loading: false,
    error: null,
    success: false,
  },

  reducers: {

    clearOrderStatus: (state) => {
      state.success = false;
      state.error = null;
    },

  },

  extraReducers: (builder) => {

    builder

      // FETCH ORDERS

      .addCase(fetchOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload;
      })

      .addCase(fetchOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // PLACE ORDER

      .addCase(placeOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })

      .addCase(placeOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.orders.push(action.payload);
        state.success = true;
      })

      .addCase(placeOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
        state.success = false;
      });

  },

});

export const { clearOrderStatus } = orderSlice.actions;

export default orderSlice.reducer;