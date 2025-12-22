import { PRODUCT_STATE } from "@/app/interfaces/product.interface";
import { ActionReducerMapBuilder, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { fetchAllProducts } from "./product.thunk";
import { Product } from "@/app/interfaces/product.interface";
const initialState: PRODUCT_STATE = {
    items: [],
    loading: false,
    error: null
}
const productSlice = createSlice({
    name: "product slice",
    initialState,
    reducers: {},
    extraReducers: (builder: ActionReducerMapBuilder<PRODUCT_STATE>) => {
        builder.addCase(fetchAllProducts.pending, (state: PRODUCT_STATE) => {
            state.loading = true;
            state.error = null;
            state.items = [];
        }).addCase(fetchAllProducts.fulfilled, (state: PRODUCT_STATE, action: PayloadAction<Product[]>) => {
            state.loading = false;
            state.error = null;
            state.items = action.payload;
        }).addCase(fetchAllProducts.rejected, (state: PRODUCT_STATE, action) => {
            state.loading = false;
            state.error = action.error.message || "failed to fetch product data";
            state.items = [];
        });
    }
});
const ProductReducer = productSlice.reducer;
export default ProductReducer;