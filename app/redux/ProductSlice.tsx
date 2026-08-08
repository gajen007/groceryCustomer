import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Product {
  productID: number;
  productName:string;
  productValue:number;
  productImage:string;
}

export interface ProductState {
  value: Product | null;
}

const initialState: ProductState = {
  value: null,
};

export const Slice = createSlice({
  name: 'CurrentProduct',
  initialState,
  reducers: {
    add: (state, action: PayloadAction<Product>) => {
      state.value = action.payload;
    },
    ProductModalClose: (state) => {
      state.value = null;
    },
  },
});

export const getCurrentProduct = (state: { CurrentProduct: ProductState }) => state.CurrentProduct.value;
export const { add, ProductModalClose } = Slice.actions;
export default Slice.reducer;