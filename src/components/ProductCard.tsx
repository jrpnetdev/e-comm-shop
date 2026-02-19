"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, Eye } from "lucide-react";
import { Product } from "@/types";
import { useCart } from "@/context/CartContext";
import StarRating from "./StarRating";

const badgeColors: Record<string, string> = {
  "Best Seller": "bg-amber-100 text-amber-800",
  New: "bg-emerald-100 text-emerald-800",
  Popular: "bg-indigo-100 text-indigo-800",
  "Editor's Pick": "bg-purple-100 text-purple-800",
  "Sold Out": "bg-neutral-100 text-neutral-600",
};

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (product.inStock) addToCart(product, 1);
  };

  return (
    <article className="group relative bg-white rounded-2xl border border-neutral-200 overflow-hidden hover:shadow-lg hover:border-neutral-300 transition-all duration-200 flex flex-col">
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-neutral-50">
        <Link
          href={`/products/${product.id}`}
          aria-label={`View ${product.name}`}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500"
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        </Link>

        {/* Overlay quick-view */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-200 pointer-events-none" />
        <Link
          href={`/products/${product.id}`}
          className="absolute bottom-3 left-1/2 -translate-x-1/2 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-200 flex items-center gap-1.5 bg-white text-neutral-800 text-xs font-medium px-3 py-1.5 rounded-full shadow-md hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          aria-label={`Quick view ${product.name}`}
        >
          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
          Quick View
        </Link>

        {/* Badge */}
        {product.badge && (
          <span
            className={`absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full ${badgeColors[product.badge] ?? "bg-neutral-100 text-neutral-700"}`}
          >
            {product.badge}
          </span>
        )}

        {/* Out of stock overlay */}
        {!product.inStock && (
          <div
            className="absolute inset-0 bg-white/60 flex items-center justify-center"
            aria-hidden="true"
          >
            <span className="text-sm font-semibold text-neutral-500 bg-white px-3 py-1 rounded-full border border-neutral-200">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4">
        <p className="text-xs text-neutral-500 mb-1">
          {product.category}
          {product.subcategory && ` › ${product.subcategory}`}
        </p>
        <Link
          href={`/products/${product.id}`}
          className="text-sm font-semibold text-neutral-900 hover:text-indigo-600 transition-colors line-clamp-2 leading-snug mb-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
        >
          {product.name}
        </Link>

        <div className="mb-3">
          <StarRating rating={product.rating} reviewCount={product.reviewCount} />
        </div>

        <div className="mt-auto flex items-center justify-between gap-2">
          <span className="text-base font-bold text-neutral-900">
            £{product.price.toFixed(2)}
          </span>
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className="flex items-center gap-1.5 bg-indigo-600 text-white text-xs font-semibold px-3 py-2 rounded-xl hover:bg-indigo-700 active:scale-95 transition-all disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
            aria-label={
              product.inStock
                ? `Add ${product.name} to cart`
                : `${product.name} is out of stock`
            }
          >
            <ShoppingCart className="w-3.5 h-3.5" aria-hidden="true" />
            Add
          </button>
        </div>
      </div>
    </article>
  );
}
