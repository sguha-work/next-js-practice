import Product from "../_libs/interfaces/product.interface";

import ProductTableComponent from "./client-components/product-table.component";
async function getProductLsit(): Promise<Array<Product> | null> {
    try {
        const stream = await fetch("http://localhost:3000/products");
        const data: Array<Product> = await stream.json();
        return data;
    } catch (e) {
        console.error("Error occured in api call");
        console.error(e);
        return null;
    }
}
async function ProductListPage() {
    const title: string = "Product List";
    const productList: Array<Product> | null = await getProductLsit()
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
            <div className="w-full max-w-4xl">
                <div className="bg-white shadow-lg rounded-xl overflow-hidden">
                    <h2>{title}</h2>
                    {productList && !productList.length && (
                        <p>No product list found</p>
                    )}
                    {productList && productList.length && (
                        <ProductTableComponent productList={productList}></ProductTableComponent>
                        
                    )}
                </div>
            </div>
        </div>
    )
}

export default ProductListPage