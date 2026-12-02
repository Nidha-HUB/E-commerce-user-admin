import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import { getProducts } from "../services/productServices.js";

// 1. FETCH PRODUCTS

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",

  async () => {

    const products = await getProducts();

    return products;

  }
);

// 2. INITIAL STATE

const initialState = {

  products: [],

  loading: false,

  error: null

};

// 3. CREATE SLICE

const productSlice = createSlice({

  name: "products",

  initialState,

  reducers: {

    // UPDATE PRODUCT STOCK IN REDUX

    updateProductStock: (state, action) => {

      const { id, stock } = action.payload;

      const product = state.products.find(
        (item) => String(item.id) === String(id)
      );

      if (product) {

        product.stock = stock;

      }

    }

  },

  extraReducers: (builder) => {

    // PENDING

    builder.addCase(fetchProducts.pending, (state) => {

      state.loading = true;

      state.error = null;

    });

    // FULFILLED

    builder.addCase(fetchProducts.fulfilled, (state, action) => {

      state.loading = false;

      state.products = action.payload;

    });

    // REJECTED

    builder.addCase(fetchProducts.rejected, (state, action) => {

      state.loading = false;

      state.error = action.error.message;

    });

  }

});

// EXPORT ACTION

export const { updateProductStock } = productSlice.actions;

export default productSlice.reducer;