"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import UserForm from "./UserForm";
import { ProductsSkeleton } from "./ProductSkeleton";
import { Product } from "@/lib/products";

type SortType = "" | "priceLow" | "priceHigh" | "name" | "ratingHigh";

type RatingType = "" | 2 | 3 | 4;

type FiltersUIProps = {
  filters: FiltersType;
  setFilters: React.Dispatch<React.SetStateAction<FiltersType>>;
  categories: string[];
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
  triggerAutoClose?: () => void;
};
type FiltersType = {
  search: string;
  sort: SortType;
  selectedCategory: string;
  minRating: RatingType;
  maxPrice: string;
};
type Option<T> = {
  label: string;
  value: T;
};

type CustomSelectProps<T extends string | number> = {
  value: T;
  onChange: (val: T) => void;
  options: Option<T>[];
  placeholder: string;
};
function formatPrice(price: number) {
  return `PKR ${Math.round(price * 300).toLocaleString()}`;
}

function StarRating({
  rate = 0,
  count = 0,
}: {
  rate?: number;
  count?: number;
}) {
  const rounded = Math.round(rate);

  return (
    <div className="flex items-center gap-1 mt-2">
      <div className="text-yellow-400 text-sm">
        {Array.from({ length: 5 }, (_, i) => (
          <span key={i}>{i < rounded ? "★" : "☆"}</span>
        ))}
      </div>
      <span className="text-xs text-gray-400">
        {rate?.toFixed(1)} ({count})
      </span>
    </div>
  );
}

function FilterSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-white/10 pb-4">
      <h3 className="text-sm font-semibold text-white mb-3">{title}</h3>
      {children}
    </div>
  );
}

function CustomSelect<T extends string | number>({
  value,
  onChange,
  options,
  placeholder,
}: CustomSelectProps<T>) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      {/* Trigger */}
      <div
        onClick={(e) => {
          e.stopPropagation();
          setOpen((prev) => !prev);
        }}
        className="w-full cursor-pointer rounded-xl border border-white/10 bg-black px-4 py-3 text-sm text-white flex justify-between items-center"
      >
        <span>
          {options.find((o) => o.value === value)?.label || placeholder}
        </span>

        <svg
          xmlns="http://www.w3.org/2000/svg"
          className={`w-4 h-4 ml-2 transition-transform duration-300 ${
            open ? "rotate-180" : "rotate-0"
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>

      {/* Dropdown */}
      <div
        className={`absolute left-0 mt-2 w-full bg-[#0d0d0d] border border-white/10 rounded-xl shadow-lg z-50
    transform transition-all duration-300 origin-top
    ${
      open
        ? "opacity-100 scale-y-100 pointer-events-auto"
        : "opacity-0 scale-y-95 pointer-events-none"
    }`}
      >
        {options.map((option) => (
          <div
            key={option.value}
            onClick={(e) => {
              e.stopPropagation(); // ✅ IMPORTANT
              onChange(option.value);
              setOpen(false);
            }}
            className={`px-4 py-3 text-sm cursor-pointer transition-colors duration-150 hover:bg-[#f89521]/10 hover:text-[#f89521] ${
              value === option.value ? "text-[#f89521]" : "text-white"
            }`}
          >
            {option.label}
          </div>
        ))}
      </div>
    </div>
  );
}
function FiltersUI({
  filters,
  setFilters,
  categories,
  setCurrentPage,
  triggerAutoClose,
}: FiltersUIProps) {
  const handleChange = <K extends keyof FiltersType>(
    key: K,
    value: FiltersType[K],
  ) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
    setCurrentPage(1);
    triggerAutoClose?.();
  };
  return (
    <div className="space-y-4">
      {/* Search */}
      <FilterSection title="Search">
        <input
          type="text"
          placeholder="Search products..."
          value={filters.search}
          onChange={(e) => handleChange("search", e.target.value)}
          className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-sm text-white"
        />
      </FilterSection>

      {/* Category */}
      <FilterSection title="Category">
        <CustomSelect
          value={filters.selectedCategory}
          onChange={(val) => handleChange("selectedCategory", val)}
          placeholder="All Categories"
          options={[
            { label: "All Categories", value: "" },
            ...categories.map((category) => ({
              label: category,
              value: category,
            })),
          ]}
        />
      </FilterSection>

      {/* Sort */}
      <FilterSection title="Sort By">
        <CustomSelect
          value={filters.sort}
          onChange={(val) => handleChange("sort", val)}
          placeholder="Default"
          options={[
            { label: "Default", value: "" },
            { label: "Price: Low to High", value: "priceLow" },
            { label: "Price: High to Low", value: "priceHigh" },
            { label: "Name: A to Z", value: "name" },
            { label: "Top Rated", value: "ratingHigh" },
          ]}
        />
      </FilterSection>

      {/* Rating */}
      <FilterSection title="Minimum Rating">
        <CustomSelect
          value={filters.minRating}
          onChange={(val) => handleChange("minRating", val)}
          placeholder="All Ratings"
          options={[
            { label: "All Ratings", value: "" },
            { label: "4★ & above", value: 4 },
            { label: "3★ & above", value: 3 },
            { label: "2★ & above", value: 2 },
          ]}
        />
      </FilterSection>

      {/* Price */}
      <FilterSection title="Max Price (PKR)">
        <input
          type="number"
          placeholder="e.g. 20000"
          value={filters.maxPrice}
          onChange={(e) => handleChange("maxPrice", e.target.value)}
          className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-sm text-white"
        />
      </FilterSection>
    </div>
  );
}
function ProductCard({ item }: { item: Product }) {
  return (
    <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-linear-to-b from-[#121212] to-[#0a0a0a] hover:border-[#f89521]/60 hover:shadow-[0_0_30px_rgba(248,149,33,0.16)] transition-all duration-300">
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-300 bg-[radial-gradient(circle_at_top_right,rgba(248,149,33,0.10),transparent_30%)] pointer-events-none" />

      {/* Badge */}
      <div className="absolute top-3 left-3 z-10">
        <span className="rounded-full border border-[#f89521]/30 bg-[#f89521]/10 px-3 py-1 text-[11px] font-medium capitalize text-[#f89521] backdrop-blur">
          {item.category}
        </span>
      </div>

      {/* Image */}
      <div className="relative flex h-65 items-center justify-center overflow-hidden bg-[#0b0b0b] p-6">
        <Image
          src={item.image}
          alt={item.title}
          width={240}
          height={240}
          className="h-full w-auto object-contain transition duration-500 group-hover:scale-110"
        />
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="min-h-13 text-sm md:text-base font-semibold leading-6 text-white line-clamp-2 group-hover:text-[#f89521] transition-colors">
          {item.title}
        </h3>

        <p className="mt-2 min-h-10 text-sm leading-5 text-gray-400 line-clamp-2">
          {item.description}
        </p>

        <StarRating rate={item.rating?.rate} count={item.rating?.count} />

        <div className="mt-5 flex items-center justify-between gap-3">
          <div>
            <p className="text-lg font-bold text-white">
              {formatPrice(item.price)}
            </p>
            <p className="text-xs text-gray-500">Imported product</p>
          </div>

          <button className="rounded-xl border border-[#f89521] bg-[#f89521] px-4 py-2 text-sm font-semibold text-black transition hover:scale-105 hover:bg-[#ffab43]">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
const ClearButton = ({
  show,
  onClick,
}: {
  show: boolean;
  onClick: () => void;
}) => {
  if (!show) return null;

  return (
    <button
      onClick={onClick}
      className="text-sm text-[#f89521] hover:underline"
    >
      Clear All
    </button>
  );
};
export default function PropertyListingPage({
  products,
  isLoading,
}: {
  products: Product[];
  isLoading: boolean;
}) {
  const [filters, setFilters] = useState({
    search: "",
    sort: "" as SortType,
    selectedCategory: "",
    minRating: "" as RatingType,
    maxPrice: "",
  });
  const [openModal, setOpenModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const itemsPerPage = 8;
  const closeTimer = useRef<NodeJS.Timeout | null>(null);
  const categories = useMemo(() => {
    return [...new Set(products.map((item) => item.category))];
  }, [products]);
  const triggerAutoClose = () => {
    if (!mobileFilterOpen) return;

    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
    }

    closeTimer.current = setTimeout(() => {
      setMobileFilterOpen(false);
    }, 1200);
  };

  const { search, sort, selectedCategory, minRating, maxPrice } = filters;
  const filteredProducts = useMemo(() => {
    let temp = [...products];

    if (search.trim()) {
      const value = search.toLowerCase();
      temp = temp.filter(
        (item) =>
          item.title.toLowerCase().includes(value) ||
          item.description.toLowerCase().includes(value) ||
          item.category.toLowerCase().includes(value),
      );
    }

    if (selectedCategory) {
      temp = temp.filter((item) => item.category === selectedCategory);
    }

    if (minRating !== "") {
      temp = temp.filter((item) => (item.rating?.rate || 0) >= minRating);
    }

    if (maxPrice.trim()) {
      const max = Number(maxPrice);
      if (!Number.isNaN(max)) {
        temp = temp.filter((item) => Math.round(item.price * 300) <= max);
      }
    }

    if (sort === "priceLow") {
      temp.sort((a, b) => a.price - b.price);
    } else if (sort === "priceHigh") {
      temp.sort((a, b) => b.price - a.price);
    } else if (sort === "name") {
      temp.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sort === "ratingHigh") {
      temp.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
    }

    return temp;
  }, [products, search, selectedCategory, minRating, maxPrice, sort]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  const safePage = currentPage > totalPages ? 1 : currentPage;

  const currentItems = useMemo(() => {
    const start = (safePage - 1) * itemsPerPage;
    return filteredProducts.slice(start, start + itemsPerPage);
  }, [filteredProducts, safePage]);
  const clearFilters = () => {
    setFilters({
      search: "",
      sort: "",
      selectedCategory: "",
      minRating: "",
      maxPrice: "",
    });
    setCurrentPage(1);
  };

  const goToPage = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // reset page if current page exceeds total pages after filter
  const hasActiveFilters = Object.values(filters).some(Boolean);
  return (
    <div className="min-h-screen bg-[#050505] text-white">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(248,149,33,0.14),transparent_30%)]" />
        <div className="mx-auto max-w-7xl px-4 py-14 md:px-6 lg:px-8 lg:py-20 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full border border-[#f89521]/30 bg-[#f89521]/10 px-4 py-1 text-xs font-medium uppercase tracking-[0.2em] text-[#f89521]">
              Premium Store
            </span>

            <h1 className="mt-4 text-3xl font-bold leading-tight text-white md:text-5xl">
              Explore Our{" "}
              <span className="text-[#f89521]">Featured Products</span>
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-6 text-gray-300 md:text-base">
              Discover stylish, high-quality, and trending products with a
              premium shopping experience. Filter, sort, and browse easily.
            </p>
            <button
              onClick={() => setOpenModal(true)}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#f89521] px-6 py-3 text-sm font-semibold text-black hover:bg-[#ffab43] transition"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-9xl px-4 py-8 md:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row">
          {/* Sidebar */}
          <aside className="w-full hidden lg:block lg:w-72.5">
            <div className="rounded-3xl border border-white/10 bg-[#0d0d0d] p-5 lg:sticky lg:top-6">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-white">Filters</h2>
                <ClearButton onClick={clearFilters} show={hasActiveFilters} />
              </div>
              <FiltersUI
                filters={filters}
                setFilters={setFilters}
                categories={categories}
                setCurrentPage={setCurrentPage}
              />
            </div>
          </aside>
          <div className="lg:hidden mb-4 flex justify-end">
            <button
              onClick={() => setMobileFilterOpen(true)}
              className="flex items-center gap-2 rounded-xl bg-[#f89521] px-4 py-2 text-sm font-medium text-white shadow-md hover:opacity-90"
            >
              Filters
            </button>
          </div>
          {/* Overlay */}

          <div
            onClick={() => setMobileFilterOpen(false)}
            className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 ${
              mobileFilterOpen ? "opacity-100 visible" : "opacity-0 invisible"
            }`}
          />

          {/* Drawer */}
          <div
            className={`fixed top-0 right-0 h-full w-87.5 z-50 bg-[#0d0d0d] p-5 overflow-y-auto transform transition-transform duration-300 ${
              mobileFilterOpen ? "translate-x-0" : "translate-x-full"
            }`}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-semibold text-white">Filters</h2>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>
            {/* Clear */}
            <ClearButton onClick={clearFilters} show={hasActiveFilters} />{" "}
            {/* SAME FILTER UI */}
            <FiltersUI
              filters={filters}
              setFilters={setFilters}
              categories={categories}
              setCurrentPage={setCurrentPage}
              triggerAutoClose={triggerAutoClose}
            />
            {/* Sticky Apply Button (🔥 pro UX) */}
            <div className="sticky bottom-0 pt-4 bg-[#0d0d0d]">
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="w-full bg-[#f89521] py-3 rounded-xl text-white font-semibold"
              >
                Apply Filters
              </button>
            </div>
          </div>
          {/* Main Content */}
          {isLoading ? (
                  <main className="flex-1 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
              <ProductsSkeleton />
            </main>
          ):(
              <main className="flex-1">
            {/* Top Bar */}
            <div className="mb-6 flex flex-col gap-4 rounded-3xl border border-white/10 bg-[#0d0d0d] p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-semibold text-white">
                  Product Collection
                </h2>
                <p className="text-sm text-gray-400">
                  Showing{" "}
                  <span className="font-medium text-white">
                    {filteredProducts.length}
                  </span>{" "}
                  products
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {search && (
                  <span className="rounded-full border border-white/10 bg-black px-3 py-1 text-xs text-gray-300">
                    Search: {search}
                  </span>
                )}
                {selectedCategory && (
                  <span className="rounded-full border border-white/10 bg-black px-3 py-1 text-xs capitalize text-gray-300">
                    {selectedCategory}
                  </span>
                )}
                {minRating !== "" && (
                  <span className="rounded-full border border-white/10 bg-black px-3 py-1 text-xs text-gray-300">
                    {minRating}★ & above
                  </span>
                )}
                {maxPrice && (
                  <span className="rounded-full border border-white/10 bg-black px-3 py-1 text-xs text-gray-300">
                    Under PKR {Number(maxPrice).toLocaleString()}
                  </span>
                )}
              </div>
              <div className="block lg:hidden">
                <ClearButton
                  onClick={clearFilters}
                  show={hasActiveFilters}
                />{" "}
              </div>
            </div>

            {/* Products Grid */}
            {currentItems.length > 0 ? (
           <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
  {currentItems.map((item) => (
        <ProductCard key={item.id} item={item} />
      ))}
</div>
            ) : (
              <div className="flex min-h-87.5 flex-col items-center justify-center rounded-3xl border border-dashed border-white/10 bg-[#0d0d0d] text-center">
                <h3 className="text-xl font-semibold text-white">
                  No products found
                </h3>
                <p className="mt-2 max-w-md text-sm text-gray-400">
                  Try changing your search or filters to find what you are
                  looking for.
                </p>
                <button
                  onClick={clearFilters}
                  className="mt-5 rounded-xl bg-[#f89521] px-5 py-2.5 text-sm font-semibold text-black hover:bg-[#ffab43] transition"
                >
                  Reset Filters
                </button>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
                <button
                  onClick={() => currentPage > 1 && goToPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="rounded-xl border border-white/10 bg-[#0d0d0d] px-4 py-2 text-sm text-white disabled:cursor-not-allowed disabled:opacity-40 hover:border-[#f89521]"
                >
                  Prev
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => (
                    <button
                      key={page}
                      onClick={() => goToPage(page)}
                      className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
                        currentPage === page
                          ? "bg-[#f89521] text-black"
                          : "border border-white/10 bg-[#0d0d0d] text-white hover:border-[#f89521]"
                      }`}
                    >
                      {page}
                    </button>
                  ),
                )}

                <button
                  onClick={() =>
                    currentPage < totalPages && goToPage(currentPage + 1)
                  }
                  disabled={currentPage === totalPages}
                  className="rounded-xl border border-white/10 bg-[#0d0d0d] px-4 py-2 text-sm text-white disabled:cursor-not-allowed disabled:opacity-40 hover:border-[#f89521]"
                >
                  Next
                </button>
              </div>
            )}
          </main>
          )}
        
        </div>
      </div>
      {/* Modal Overlay */}
      <div
        onClick={() => setOpenModal(false)}
        className={`fixed inset-0 Z-100 bg-black/60 transition-opacity duration-300 ${
          openModal ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      />

      {/* Modal Content */}
      <div
        className={`fixed inset-0 z-110 flex items-center justify-center px-4 transition-all duration-300 ${
          openModal
            ? "opacity-100 scale-100"
            : "opacity-0 scale-95 pointer-events-none"
        }`}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-md bg-[#0d0d0d] border border-white/10 rounded-2xl  relative"
        >
          {/* Close Button */}
          <button
            onClick={() => setOpenModal(false)}
            className="absolute top-3 right-3 text-gray-400 hover:text-white"
          >
            ✕
          </button>

          {/* 🔥 FORM RENDER HERE */}
          <UserForm setOpenModal={setOpenModal} />
        </div>
      </div>
    </div>
  );
}
