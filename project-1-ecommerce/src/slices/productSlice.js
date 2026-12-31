import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import {
  getProducts,
  addProduct,
  editProduct,
  deleteProduct
} from "../services/productServices.js";


// 1. FETCH PRODUCTS
export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async () => {
    const products = await getProducts();
    return products;
  }
);


// 2. ADD PRODUCT
export const addProductThunk = createAsyncThunk(
  "products/addProduct",
  async (productData) => {
    const product = await addProduct(productData);
    return product;
  }
);


// 3. EDIT PRODUCT
export const editProductThunk = createAsyncThunk(
  "products/editProduct",
  async ({ id, productData }) => {
    const product = await editProduct(id, productData);
    return product;
  }
);


// 4. DELETE PRODUCT
export const deleteProductThunk = createAsyncThunk(
  "products/deleteProduct",
  async (id) => {
    const deletedId = await deleteProduct(id);
    return deletedId;
  }
);


// 5. INITIAL STATE
const initialState = {
  products: [],
  loading: false,
  error: null
};


// 6. CREATE SLICE
const productSlice = createSlice({

  name: "products",

  initialState,

  reducers: {

    // UPDATE PRODUCT STOCK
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


  // 7. HANDLE API RESPONSES
  extraReducers: (builder) => {

    // FETCH PRODUCTS
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })

      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });


    // ADD PRODUCT
    builder
      .addCase(addProductThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(addProductThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.products.push(action.payload);
      })

      .addCase(addProductThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });


    // EDIT PRODUCT
    builder
      .addCase(editProductThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(editProductThunk.fulfilled, (state, action) => {
        state.loading = false;

        const index = state.products.findIndex(
          (item) => String(item.id) === String(action.payload.id)
        );

        if (index !== -1) {
          state.products[index] = action.payload;
        }
      })

      .addCase(editProductThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });


    // DELETE PRODUCT
    builder
      .addCase(deleteProductThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(deleteProductThunk.fulfilled, (state, action) => {
        state.loading = false;

        state.products = state.products.filter(
          (item) => String(item.id) !== String(action.payload)
        );
      })

      .addCase(deleteProductThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });

  }

});


export const { updateProductStock } = productSlice.actions;

export default productSlice.reducer;