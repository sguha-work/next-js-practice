import ProductDetailsPageParams from "@/app/_libs/interfaces/product-details-page-params.interface";
import type Product from "@/app/_libs/interfaces/product.interface";
import Image from "next/image";
async function getProductDetails(id: string): Promise<Product | null> {
    const stream = await fetch("http://localhost:3000/products/" + id.toString());
    const productDetails: Product = await stream.json();
    return productDetails;
}
async function ProductDetailsComponent({ params }: ProductDetailsPageParams) {
    const { id } = await params;
    const productDetails: Product | null = await getProductDetails(id);
    return (
        <div>
            ProductDetailsComponent {id}
            {productDetails && (<>
                <h2>{productDetails.title}</h2>
                <Image src={productDetails.image} width={300} height={200} alt="no image"></Image>
                <b>{productDetails.type}</b>
                <b>{productDetails.price}</b>
                <p>{productDetails.description}</p>
            </>)}

        </div>
    )
}

export default ProductDetailsComponent