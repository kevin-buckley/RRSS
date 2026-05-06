import Link from "next/link";
import "./globals.css";
import { HeaderMark } from "./components/Illustrations";
import { getCartItemCount } from "../lib/cart";

export const metadata = {
  title: "Round Rock Sasquatch Society",
  description:
    "Your definitive guide to finding Sasquatch in Round Rock, Texas. Field research, sighting reports, and expert tips from the cedar breaks.",
};

export const dynamic = "force-dynamic";

export default function RootLayout({ children }) {
  const cartCount = getCartItemCount();

  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="container site-header-inner">
            <Link href="/" className="site-title-link">
              <HeaderMark />
              <span className="site-title-text">
                <span className="site-title">Round Rock Sasquatch Society</span>
                <span className="site-tagline">
                  Central Texas Field Research &amp; Chronicles
                </span>
              </span>
            </Link>
            <nav className="site-nav" aria-label="Main">
              <Link href="/" className="site-nav-link">
                Home
              </Link>
              <Link href="/about" className="site-nav-link">
                About
              </Link>
              <Link href="/shop" className="site-nav-link">
                Shop
              </Link>
              <Link href="/cart" className="site-nav-cart" aria-label="Cart">
                <svg
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 4h2.5L7 16h11l2-8H6.5" />
                  <circle cx="9" cy="20" r="1.4" fill="currentColor" />
                  <circle cx="17" cy="20" r="1.4" fill="currentColor" />
                </svg>
                <span>Cart</span>
                {cartCount > 0 && (
                  <span className="site-nav-cart-count">{cartCount}</span>
                )}
              </Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <div className="container site-footer-inner">
            <p>
              &copy; {new Date().getFullYear()} Round Rock Sasquatch Society.
              All sightings reported in good faith.
            </p>
            <nav className="site-footer-nav">
              <Link href="/about">About</Link>
              <Link href="/shop">Shop</Link>
              <Link href="/cart">Cart</Link>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
