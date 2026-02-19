"use client";

import { categories } from "@/data/products";
import { SlidersHorizontal, X } from "lucide-react";
import { useState } from "react";

interface FilterSidebarProps {
  selectedCategory: string;
  onCategoryChange: (cat: string) => void;
  maxPrice: number;
  onMaxPriceChange: (price: number) => void;
  inStockOnly: boolean;
  onInStockChange: (val: boolean) => void;
  sortBy: string;
  onSortChange: (val: string) => void;
}

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
  { value: "newest", label: "Newest" },
];

export default function FilterSidebar({
  selectedCategory,
  onCategoryChange,
  maxPrice,
  onMaxPriceChange,
  inStockOnly,
  onInStockChange,
  sortBy,
  onSortChange,
}: FilterSidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const filterContent = (
    <div className="space-y-6">
      {/* Sort */}
      <div>
        <h3 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3">
          Sort By
        </h3>
        <div className="space-y-1">
          {sortOptions.map((opt) => (
            <label
              key={opt.value}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <input
                type="radio"
                name="sort"
                value={opt.value}
                checked={sortBy === opt.value}
                onChange={() => onSortChange(opt.value)}
                className="accent-indigo-600 w-4 h-4"
              />
              <span className="text-sm text-neutral-700 group-hover:text-indigo-600 transition-colors">
                {opt.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Category */}
      <div>
        <h3 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3">
          Category
        </h3>
        <div className="space-y-1">
          <label className="flex items-center gap-2.5 cursor-pointer group">
            <input
              type="radio"
              name="category"
              value=""
              checked={selectedCategory === ""}
              onChange={() => onCategoryChange("")}
              className="accent-indigo-600 w-4 h-4"
            />
            <span className="text-sm text-neutral-700 group-hover:text-indigo-600 transition-colors">
              All Categories
            </span>
          </label>
          {categories.map((cat) => (
            <label
              key={cat}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <input
                type="radio"
                name="category"
                value={cat}
                checked={selectedCategory === cat}
                onChange={() => onCategoryChange(cat)}
                className="accent-indigo-600 w-4 h-4"
              />
              <span className="text-sm text-neutral-700 group-hover:text-indigo-600 transition-colors">
                {cat}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <h3 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3">
          Max Price
        </h3>
        <input
          type="range"
          min={10}
          max={700}
          step={10}
          value={maxPrice}
          onChange={(e) => onMaxPriceChange(Number(e.target.value))}
          className="w-full accent-indigo-600"
          aria-label={`Max price £${maxPrice}`}
        />
        <div className="flex justify-between text-xs text-neutral-500 mt-1">
          <span>£10</span>
          <span className="font-semibold text-indigo-600">£{maxPrice}</span>
          <span>£700</span>
        </div>
      </div>

      {/* In Stock */}
      <div>
        <h3 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3">
          Availability
        </h3>
        <label className="flex items-center gap-2.5 cursor-pointer group">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => onInStockChange(e.target.checked)}
            className="accent-indigo-600 w-4 h-4 rounded"
          />
          <span className="text-sm text-neutral-700 group-hover:text-indigo-600 transition-colors">
            In Stock Only
          </span>
        </label>
      </div>

      {/* Reset */}
      <button
        onClick={() => {
          onCategoryChange("");
          onMaxPriceChange(700);
          onInStockChange(false);
          onSortChange("featured");
        }}
        className="text-xs text-indigo-600 hover:text-indigo-700 font-medium underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
      >
        Reset all filters
      </button>
    </div>
  );

  return (
    <>
      {/* Mobile filter button */}
      <button
        className="lg:hidden flex items-center gap-2 px-4 py-2 bg-white border border-neutral-200 rounded-xl text-sm font-medium text-neutral-700 hover:border-indigo-300 hover:text-indigo-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        onClick={() => setMobileOpen(true)}
        aria-label="Open filters"
      >
        <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
        Filters
      </button>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-label="Product filters"
          aria-modal="true"
        >
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute right-0 top-0 bottom-0 w-72 bg-white shadow-xl p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-semibold text-neutral-900">Filters</h2>
              <button
                onClick={() => setMobileOpen(false)}
                className="p-1 rounded-lg hover:bg-neutral-100 text-neutral-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                aria-label="Close filters"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            {filterContent}
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <aside
        className="hidden lg:block w-52 shrink-0"
        aria-label="Product filters"
      >
        <div className="sticky top-24">
          <div className="flex items-center gap-2 mb-6">
            <SlidersHorizontal className="w-4 h-4 text-neutral-500" aria-hidden="true" />
            <h2 className="text-sm font-semibold text-neutral-900">Filters</h2>
          </div>
          {filterContent}
        </div>
      </aside>
    </>
  );
}
