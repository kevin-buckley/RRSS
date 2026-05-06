import Link from "next/link";
import { getAllProducts, formatPrice } from "../../lib/products";
import { ProductImage } from "../components/ProductImage";

export const metadata = {
  title: "Shop | Round Rock Sasquatch Society",
  description:
    "Field-tested gear for the suburban Sasquatch researcher. Sales fund trail camera batteries.",
};

export default function ShopPage() {
  const products = getAllProducts();

  return (
    <div className="container shop-container">
      <header className="shop-header">
        <p className="shop-eyebrow">Society Provisions</p>
        <h1 className="shop-title">The Society Shop</h1>
        <p className="shop-sub">
          Field-tested gear, hand-vetted by Society researchers. Most items
          ship from the back of Bill's truck within 6–8 weeks. Sales fund trail
          camera batteries and the occasional emergency tire on the trailhead
          access road.
        </p>
      </header>

      <div className="product-grid">
        {products.map((product) => (
          <article className="product-card" key={product.slug}>
            <Link href={`/shop/${product.slug}`} className="product-card-media">
              <ProductImage variant={product.image} />
            </Link>
            <div className="product-card-body">
              <p className="product-card-category">{product.category}</p>
              <h2 className="product-card-title">
                <Link href={`/shop/${product.slug}`}>{product.name}</Link>
              </h2>
              <p className="product-card-tagline">{product.tagline}</p>
              <div className="product-card-footer">
                <span className="product-card-price">
                  {formatPrice(product.price)}
                </span>
                <Link
                  href={`/shop/${product.slug}`}
                  className="product-card-link"
                >
                  View →
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
