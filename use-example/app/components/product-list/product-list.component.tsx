"use client"
import { useEffect } from "react";
import type FetchProductListResponse from "../../interfaces/FetchProductListResponse.interface"
import type { Product } from "../../interfaces/Product.interface";
import ProductCardComponent from "../product-card/product-card.component";
interface ProductListComponentProps {
    productListData: FetchProductListResponse
}
function ProductListComponent(props: ProductListComponentProps) {
    const products: Array<Product> = props.productListData.products;
    useEffect(() => {
        console.log("products", products)
    }, []);
    return (
        <div>
            <h3>Here is the list of the products</h3>
            {products.map((product, index) => (<ProductCardComponent key={index} productData={product}></ProductCardComponent>))}
        </div>
    )
}

export default ProductListComponent