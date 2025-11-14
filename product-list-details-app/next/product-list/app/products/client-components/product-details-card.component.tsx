import ProductDetailsCardComponentProps from "@/app/_libs/interfaces/product-details-card-component-props.interface"
import Image from "next/image"

function ProductDetailsCardComponent({productDetails}: ProductDetailsCardComponentProps) {
    return (
        <div className="max-w-sm mx-auto bg-white rounded-xl shadow-md overflow-hidden">
            <Image
                src={productDetails.image} width={300} height={200} alt="no image"
                className="w-full h-48 object-cover"
            />

            <div className="p-5">
                <h2 className="text-xl font-semibold text-gray-800 mb-2">
                    {productDetails.title}
                </h2>

                <p className="text-gray-600 text-sm leading-relaxed">
                    {productDetails.description}
                </p>
            </div>
        </div>
    )
}

export default ProductDetailsCardComponent