import Image from "next/image";
import Link from "next/link";
import { Product } from "../_libs/interfaces/product.interface";

async function ProductsPage() {
    const res = await fetch("http://localhost:3000/products");
    const products:Array<Product> = await res.json();
    return (
        <div>
            <h2>Products Page</h2>
            {products.map(product => (
                <div key={product.id} className="p-4 border rounded-lg">
                    <Link href={`/products/${product.id}`}>
                    <Image
                        src={product.image}
                        alt={product.productName}
                        width={300}
                        height={200}
                        className="rounded-md object-cover"
                    />
                    </Link>
                    <h2 className="text-lg font-semibold mt-3">{product.title}</h2>
                </div>
            ))}
        </div>
    )
}

export default ProductsPage