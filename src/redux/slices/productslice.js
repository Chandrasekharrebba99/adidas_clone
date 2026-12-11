import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';


export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (_, { signal }) => {
    const response = await axios.get('https://fakestoreapi.com/products/', { signal });
    if (!Array.isArray(response.data)) {
      throw new Error('The product catalog returned an unexpected response.');
    }
    return response.data;
  }
);
// https://dummyjson.com/products
const productSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    cart: [], 
    status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
  },
  reducers: {
    
     addToCart: (state, action) => {
      const product = action.payload;
      const existingProduct = state.cart.find(item => item.id === product.id);
      
      if (existingProduct) {
     
        existingProduct.quantity += 1;
      } else {

        state.cart.push({ ...product, quantity: 1 });
      }
    },
    
    decreaseQuantity: (state, action) => {
      const product = state.cart.find(item => item.id === action.payload);
      if (product && product.quantity > 1) {
        product.quantity -= 1;
      }
    },

    // Remove a product from the cart
    removeFromCart: (state, action) => {
      const productId = action.payload;
      // console.log(productId)
      state.cart = state.cart.filter(item => item.id !== productId.id);
    },
    
    
    

    clearCart: (state) => {
      state.cart = [];
    },
  },
  extraReducers: (builder) => {
    builder 
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = [...action.payload].reverse();
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});
export const { addToCart, decreaseQuantity, removeFromCart, clearCart } = productSlice.actions;

export default productSlice.reducer;
