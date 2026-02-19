"use client";

import { products } from "@/data/products";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, ArrowLeft, CheckCircle, XCircle, Minus, Plus } from "lucide-react";
import { useState, use } from "react";
import { useCart } from "@/context/CartContext";
import StarRating from "@/components/StarRating";
import ProductCard from "@/components/ProductCard";

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const product = products.find((p) => p.id === id);
  if (!product) notFound();

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return <ProductDetail product={product} related={related} />;
}

function ProductDetail({
  product,
  related,
}: {
  product: (typeof products)[0];
  related: (typeof products);
}) {
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex items-center gap-2 text-sm text-neutral-500">
          <li>
            <Link href="/" className="hover:text-indigo-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/products" className="hover:text-indigo-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded">
              Products
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link
              href={`/products?category=${product.category}`}
              className="hover:text-indigo-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
            >
              {product.category}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-neutral-900 font-medium truncate max-w-[200px]" aria-current="page">
            {product.name}
          </li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16">
        {/* Image */}
        <div className="relative aspect-square rounded-2xl overflow-hidden bg-white border border-neutral-200 shadow-sm">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
          {product.badge && (
            <span
              className={`absolute top-4 left-4 text-xs font-semibold px-3 py-1.5 rounded-full ${
                product.badge === "Sold Out"
                  ? "bg-neutral-100 text-neutral-600"
                  : product.badge === "Best Seller"
                  ? "bg-amber-100 text-amber-800"
                  : product.badge === "New"
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-indigo-100 text-indigo-800"
              }`}
            >
              {product.badge}
            </span>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <p className="text-sm text-neutral-500 mb-2">
            {product.category}
            {product.subcategory && (
              <span className="text-neutral-400"> › {product.subcategory}</span>
            )}
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 mb-3 leading-tight">
            {product.name}
          </h1>

          <div className="mb-4">
            <StarRating rating={product.rating} reviewCount={product.reviewCount} size="md" />
          </div>

          <p className="text-3xl font-extrabold text-neutral-900 mb-4">
            £{product.price.toFixed(2)}
          </p>

          <p className="text-neutral-600 leading-relaxed mb-6">
            {product.description}
          </p>

          {/* Stock status */}
          <div className="flex items-center gap-2 mb-6">
            {product.inStock ? (
              <>
                <CheckCircle className="w-4 h-4 text-emerald-500" aria-hidden="true" />
                <span className="text-sm font-medium text-emerald-700">In Stock — ready to ship</span>
              </>
            ) : (
              <>
                <XCircle className="w-4 h-4 text-red-400" aria-hidden="true" />
                <span className="text-sm font-medium text-red-600">Out of Stock</span>
              </>
            )}
          </div>

          {/* Quantity + Add to cart */}
          {product.inStock && (
            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <label htmlFor="quantity" className="text-sm font-medium text-neutral-700">
                  Quantity
                </label>
                <div
                  className="flex items-center border border-neutral-200 rounded-xl overflow-hidden bg-white"
                  role="group"
                  aria-label="Quantity selector"
                >
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="p-3 hover:bg-neutral-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500"
                    aria-label="Decrease quantity"
                    disabled={qty <= 1}
                  >
                    <Minus className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <span
                    id="quantity"
                    className="w-12 text-center text-base font-semibold"
                    aria-live="polite"
                    aria-atomic="true"
                  >
                    {qty}
                  </span>
                  <button
                    onClick={() => setQty((q) => q + 1)}
                    className="p-3 hover:bg-neutral-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <button
                onClick={handleAddToCart}
                className={`w-full flex items-center justify-center gap-2 font-semibold py-4 rounded-xl transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 ${
                  added
                    ? "bg-emerald-600 text-white"
                    : "bg-indigo-600 hover:bg-indigo-700 text-white active:scale-[0.99]"
                }`}
                aria-live="polite"
              >
                {added ? (
                  <>
                    <CheckCircle className="w-5 h-5" aria-hidden="true" />
                    Added to Cart!
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-5 h-5" aria-hidden="true" />
                    Add to Cart — £{(product.price * qty).toFixed(2)}
                  </>
                )}
              </button>

              <Link
                href="/checkout"
                className="block w-full text-center bg-neutral-900 hover:bg-neutral-800 text-white font-semibold py-4 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
                onClick={() => addToCart(product, qty)}
              >
                Buy Now
              </Link>
            </div>
          )}

          {/* Back link */}
          <Link
            href="/products"
            className="mt-8 inline-flex items-center gap-1.5 text-sm text-neutral-500 hover:text-indigo-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to Products
          </Link>
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <section aria-labelledby="related-heading">
          <h2
            id="related-heading"
            className="text-xl font-bold text-neutral-900 mb-5"
          >
            More from {product.category}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
