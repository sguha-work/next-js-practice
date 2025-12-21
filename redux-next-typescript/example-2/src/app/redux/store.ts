import { configureStore } from "@reduxjs/toolkit";
import ProductReducer from "./product/product.reducer";
export const store = configureStore({
    reducer: {
        products: ProductReducer
    }
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;