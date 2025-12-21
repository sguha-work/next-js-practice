"use client"
import "./product-card.component.css";
import type { Product } from "../../interfaces/Product.interface";
import Image from "next/image";

interface ProductCardComponentProps {
    productData: Product;
}

function ProductCardComponent({ productData }: ProductCardComponentProps) {
    const {
        title,
        thumbnail,
        description,
        tags = [],
        price,
        discountPercentage,
        rating,
        brand,
        category,
        reviews = [],
    } = productData;

    const priceFormatted = typeof price === "number" ? `$${price.toFixed(2)}` : price;

    return (
        <article className="product-card" aria-label={title}>
            <div className="card-image">
                <Image
                    src={thumbnail}
                    alt={title}
                    width={200}
                    height={150}
                    className="product-image"
                />
                <div className="price-badge">
                    <span className="price">{priceFormatted}</span>
                    {discountPercentage ? <span className="discount">-{discountPercentage}%</span> : null}
                </div>
            </div>

            <div className="product-body">
                <h3 className="product-title">{title}</h3>
                <p className="product-description">{description}</p>

                <div className="meta-row">
                    <div className="product-tags">
                        {tags.slice(0, 4).map((tag) => (
                            <span key={tag} className="tag">
                                {tag}
                            </span>
                        ))}
                    </div>

                    <div className="rating">⭐ {rating}</div>
                </div>

                {reviews && reviews.length > 0 ? (
                    <blockquote className="review-snippet">
                        “{reviews[0].comment.slice(0, 120)}”
                        <cite> — {reviews[0].reviewerName}</cite>
                    </blockquote>
                ) : null}

                <div className="product-footer">
                    <div className="brand-cat">{brand} · {category}</div>
                    <div className="actions">
                        <button className="btn-primary" type="button">Add to cart</button>
                    </div>
                </div>
            </div>
        </article>
    );
}

export default ProductCardComponent;