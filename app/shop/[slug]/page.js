import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getProduct,
  getAllProductSlugs,
  formatPrice,
} from "../../../lib/products";
import { ProductImage } from "../../components/ProductImage";
import { MarkdownContent } from "../../components/Markdown";
import { addToCart } from "../../actions/cart";

export function generateStaticParams() {
  return getAllProductSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }) {
  const product = getProduct(params.slug);
  if (!product) return {};
  return {
    title: `${product.name} | Round Rock Sasquatch Society`,
    description: product.tagline,
  };
}

export default function ProductPage({ params }) {
  const product = getProduct(params.slug);
  if (!product) notFound();

  return (
    <div className="container product-page">
      <Link href="/shop" className="article-back">
        ← Back to shop
      </Link>

      <div className="product-detail">
        <div className="product-detail-media">
          <ProductImage variant={product.image} />
        </div>

        <div className="product-detail-info">
          <p className="product-card-category">{product.category}</p>
          <h1 className="product-detail-title">{product.name}</h1>
          <p className="product-detail-tagline">{product.tagline}</p>

          <div className="product-detail-price-row">
            <span className="product-detail-price">
              {formatPrice(product.price)}
            </span>
            {product.inStock ? (
              <span className="product-stock in-stock">In stock</span>
            ) : (
              <span className="product-stock out-of-stock">
                Backordered (Doug is on it)
              </span>
            )}
          </div>

          <form action={addToCart} className="add-to-cart-form">
            <input type="hidden" name="slug" value={product.slug} />
            <label className="qty-label">
              <span>Quantity</span>
              <input
                type="number"
                name="qty"
                defaultValue="1"
                min="1"
                max="99"
                className="qty-input"
              />
            </label>
            <button
              type="submit"
              className="btn btn-primary add-to-cart-btn"
              disabled={!product.inStock}
            >
              Add to Cart
            </button>
          </form>

          <p className="product-detail-shipping">
            Free shipping on orders over $150. Ships from a vehicle that is, in
            most legal interpretations, a truck.
          </p>
        </div>
      </div>

      <div className="product-detail-body">
        <MarkdownContent content={product.content} />
      </div>
    </div>
  );
}
