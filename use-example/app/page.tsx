import { use } from 'react';
import ProductListComponent from './components/product-list/product-list.component';
import FetchProductListResponse from './interfaces/FetchProductListResponse.interface';
export default function Home() {
  const productData: FetchProductListResponse = use(fetch("https://dummyjson.com/products").then((res) => res.json()))
  // const productData: FetchProductListResponse = use(productDataPromise.json().then(data => {
  //   console.log("data",data)
  //   return data;
  // }))
  return (
    <>
      <ProductListComponent productListData={productData}></ProductListComponent>
    </>
  )
}
