import { createAsyncThunk } from "@reduxjs/toolkit";
import { ACTION_PRODUCT } from "./product.action";
import URL from "@/app/constants/url.constant";
import { API_GET_PRODUCT_RESPONSE, Product } from "@/app/interfaces/product.interface";

export const fetchAllProducts = createAsyncThunk(
    ACTION_PRODUCT.FETCH_ALL_PRODUCT,
    async (): Promise<Product[]> => {console.log("caling api")
        const stream = await fetch(URL.PRODUCTS.FETCH_ALL_PRODUCT);
        const data: API_GET_PRODUCT_RESPONSE = await stream.json();
        return data.products;
    }
);