"use client"
import Product from "@/app/_libs/interfaces/product.interface"
import ProductTableComponentProps from "@/app/_libs/interfaces/product-table-component-props.interface"
import { useState } from "react";
import ProductDetailsCardComponent from "./product-details-card.component";
function ProductTableComponent({ productList }: ProductTableComponentProps) {
  const [productDetails, setProductDetails] = useState<Product | null>(null);
  const loadProductDetails = (event: React.MouseEvent<HTMLAnchorElement>, productDetails: Product)=>{
    event.preventDefault();
    setProductDetails(productDetails)
  }
  return (
    <>
    <table className="w-full border-collapse text-left">
      <thead className="bg-gray-100 text-gray-700">
        <tr>
          <th className="p-4 font-medium">Id</th>
          <th className="p-4 font-medium">Title</th>
          <th className="p-4 font-medium">Type</th>
          <th className="p-4 font-medium">Price</th>
        </tr>
      </thead>
      <tbody className="text-gray-600">
        {
          productList.map((product: Product, index) => (
            <tr className="border-t hover:bg-gray-50 transition" key={index}>
              <td className="p-4" >{product?.id}</td>
              <td className="p-4" style={{ cursor: "pointer" }}>
                <a onClick={(event: React.MouseEvent<HTMLAnchorElement>)=>{
                  loadProductDetails(event, product);
                }} href={"/products/" + product.id}>
                  {product.title}
                </a></td>
              <td className="p-4">{product?.type}</td>
              <td className="p-4">{product?.price}</td>
            </tr>
          )
          )
        }
      </tbody>
    </table>
    {productDetails && (
      <ProductDetailsCardComponent productDetails={productDetails}></ProductDetailsCardComponent>
    )}
    </>
  )
}

export default ProductTableComponent