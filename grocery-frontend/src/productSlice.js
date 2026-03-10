// src/productSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: [], // {id, name, category, price, stock}
};

const productSlice = createSlice({
  name: "product",
  initialState,
  // reducers: {
  //   setProducts: (state, action) => {
  //     state.products = action.payload;
  //   },
  //   addProduct: (state, action) => {
  //     state.products.push(action.payload);
  //   },
  //   removeProduct: (state, action) => {
  //     state.products = state.products.filter(p => p.id !== action.payload);
  //   },
  // },
  reducers: {
  // setProducts: (state, action) => {
  //   state.products = action.payload;
  // },
  setProducts: (state, action) => {
  if (state.products.length === 0) {
    state.products = action.payload;
  }
},


  addProduct: (state, action) => {
    state.products.push(action.payload);
  },

  removeProduct: (state, action) => {
    state.products = state.products.filter(
      p => p.id !== action.payload
    );
  },

  updateStock: (state, action) => {
    const { id, qty } = action.payload;
    const product = state.products.find(p => p.id === id);
    if (product) {
      product.stock += qty;
    }
  }
}

});

export const { setProducts, addProduct, removeProduct,updateStock } = productSlice.actions;
export default productSlice.reducer;
