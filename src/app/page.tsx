import Link from "next/link";
import { ArrowRight, Zap, Shield, Truck, RotateCcw } from "lucide-react";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";

const featuredProducts = products.filter((p) => p.badge === "Best Seller" || p.badge === "Editor's Pick");

const categories = [
  {
    name: "Electronics",
    description: "Monitors, audio, peripherals & more",
    href: "/products?category=Electronics",
    bg: "from-indigo-500 to-indigo-700",
    emoji: "💻",
  },
  {
    name: "Furniture",
    description: "Standing desks, chairs & storage",
    href: "/products?category=Furniture",
    bg: "from-emerald-500 to-emerald-700",
    emoji: "🪑",
  },
  {
    name: "Accessories",
    description: "Hubs, stands, mounts & organisation",
    href: "/products?category=Accessories",
    bg: "from-amber-500 to-amber-600",
    emoji: "🔌",
  },
  {
    name: "Lighting",
    description: "Desk lamps & monitor light bars",
    href: "/products?category=Lighting",
    bg: "from-purple-500 to-purple-700",
    emoji: "💡",
  },
];

const perks = [
  { Icon: Truck, title: "Free Shipping", description: "On all orders over £50" },
  { Icon: RotateCcw, title: "30-day Returns", description: "No questions asked" },
  { Icon: Shield, title: "2-year Warranty", description: "On all products" },
  { Icon: Zap, title: "Fast Dispatch", description: "Same-day if ordered by 2 pm" },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section
        className="relative bg-gradient-to-br from-neutral-900 via-indigo-950 to-neutral-900 text-white overflow-hidden"
        aria-label="Hero"
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-indigo-500 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-36">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-semibold text-indigo-300 uppercase tracking-widest mb-4">
              New Collection 2025
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
              Elevate Your{" "}
              <span className="text-indigo-400">Workspace</span>
            </h1>
            <p className="text-lg text-neutral-300 leading-relaxed mb-8 max-w-lg">
              Premium tech accessories, ergonomic furniture, and smart devices
              curated for the modern professional. Work better, feel better.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-6 py-3.5 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-900"
              >
                Shop All Products
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/products?category=Electronics"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3.5 rounded-xl border border-white/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-900"
              >
                View Electronics
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Perks bar */}
      <section className="bg-white border-b border-neutral-200" aria-label="Store perks">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {perks.map(({ Icon, title, description }) => (
              <div key={title} className="flex items-center gap-3">
                <div
                  className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <Icon className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-neutral-900">{title}</p>
                  <p className="text-xs text-neutral-500">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14" aria-labelledby="categories-heading">
        <h2
          id="categories-heading"
          className="text-2xl font-bold text-neutral-900 mb-6"
        >
          Shop by Category
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              href={cat.href}
              className={`group relative bg-gradient-to-br ${cat.bg} rounded-2xl p-6 text-white overflow-hidden hover:shadow-xl transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2`}
            >
              <div className="absolute -right-4 -bottom-4 text-7xl opacity-20 group-hover:opacity-30 transition-opacity select-none">
                {cat.emoji}
              </div>
              <p className="text-3xl mb-3 relative z-10" aria-hidden="true">
                {cat.emoji}
              </p>
              <h3 className="text-lg font-bold mb-1 relative z-10">{cat.name}</h3>
              <p className="text-sm text-white/80 relative z-10">{cat.description}</p>
              <div className="mt-4 flex items-center gap-1 text-sm font-semibold relative z-10 group-hover:gap-2 transition-all">
                Shop now
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16" aria-labelledby="featured-heading">
        <div className="flex items-center justify-between mb-6">
          <h2 id="featured-heading" className="text-2xl font-bold text-neutral-900">
            Featured Products
          </h2>
          <Link
            href="/products"
            className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
          >
            View all
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredProducts.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-indigo-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold mb-1">Ready to upgrade your setup?</h2>
            <p className="text-indigo-200 text-sm">
              Browse over 20 curated products — free shipping on every order.
            </p>
          </div>
          <Link
            href="/products"
            className="shrink-0 bg-white text-indigo-700 font-semibold px-6 py-3 rounded-xl hover:bg-indigo-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-600"
          >
            Shop Now
          </Link>
        </div>
      </section>
    </div>
  );
}
