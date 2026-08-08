import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface CartItem {
  itemID: number;
  itemCount: number;
  itemName:string;
  itemValue:number;
  itemImage:string;
}

interface CartState {
  value: CartItem[];
}

const initialState: CartState = {
  value: [],
};

export const cartSlice = createSlice({
  name: 'cartItems',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<CartItem>) => {
      const newItem = action.payload;
      const existingItemIndex = state.value.findIndex((item: CartItem) => item.itemID === newItem.itemID);
      if (existingItemIndex !== -1) {
        state.value[existingItemIndex].itemCount += newItem.itemCount;
      } else {
        state.value.push(newItem);
      }
    },
    removeFromCart: (state, action: PayloadAction<number>) => {
      const itemIdToRemove = action.payload;
      state.value = state.value.filter((item: CartItem) => item.itemID !== itemIdToRemove);
    },
    flushCart: (state) => {
      state.value = [];
    },
  },
});

export const getCartData = (state: { cartItems: CartState }) => state.cartItems?.value;
export const { addToCart, removeFromCart, flushCart } = cartSlice.actions;
export default cartSlice.reducer;