"use client";

import { useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { RotateCcw, Search, X } from "lucide-react";
import type { ServiceSort } from "@/types/service";

interface ServicesFilterBarProps {
  initialQuery: {
    q: string;
    category: string;
    minPrice: string;
    maxPrice: string;
    available: string;
    sort: ServiceSort;
  };
  categories: string[];
}

export default function ServicesFilterBar({
  initialQuery,
  categories,
}: ServicesFilterBarProps) {
  const router = useRouter();
  const searchRef = useRef<HTMLInputElement>(null);
  const [q, setQ] = useState(initialQuery.q);
  const [category, setCategory] = useState(initialQuery.category);
  const [minPrice, setMinPrice] = useState(initialQuery.minPrice);
  const [maxPrice, setMaxPrice] = useState(initialQuery.maxPrice);
  const [available, setAvailable] = useState(initialQuery.available);
  const [sort, setSort] = useState<ServiceSort>(initialQuery.sort);

  function applyFilters(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();

    if (q.trim()) params.set("q", q.trim());
    if (category) params.set("category", category);
    if (minPrice.trim()) params.set("minPrice", minPrice.trim());
    if (maxPrice.trim()) params.set("maxPrice", maxPrice.trim());
    if (available) params.set("available", available);
    if (sort !== "name_asc") params.set("sort", sort);

    const queryString = params.toString();
    router.push(queryString ? `/services?${queryString}` : "/services");
  }

  function resetFilters() {
    setQ("");
    setCategory("");
    setMinPrice("");
    setMaxPrice("");
    setAvailable("");
    setSort("name_asc");
    router.push("/services");
  }

  return (
    <form className="filters-panel" onSubmit={applyFilters} role="search">
      <div className="filter-search-row">
        <div className="filter-search-field">
          <Search size={18} className="filter-search-icon" aria-hidden="true" />
          <input
            ref={searchRef}
            type="search"
            name="q"
            value={q}
            onChange={(event) => setQ(event.target.value)}
            placeholder="Search services or keywords..."
            aria-label="Search services"
            maxLength={100}
            className="filter-input filter-search-input"
          />
          {q && (
            <button
              type="button"
              className="filter-clear-button"
              aria-label="Clear search"
              onClick={() => {
                setQ("");
                searchRef.current?.focus();
              }}
            >
              <X size={16} aria-hidden="true" />
            </button>
          )}
        </div>

        <button type="submit" className="hero-primary-button filter-submit-button">
          Search
        </button>
      </div>

      <div className="filter-grid">
        <label className="filter-field">
          <span className="filter-label">Category</span>
          <select
            name="category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="filter-input"
          >
            <option value="">All Categories</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <label className="filter-field">
          <span className="filter-label">Min Price (৳)</span>
          <input
            type="number"
            name="minPrice"
            min="0"
            step="100"
            value={minPrice}
            onChange={(event) => setMinPrice(event.target.value)}
            placeholder="0"
            className="filter-input"
          />
        </label>

        <label className="filter-field">
          <span className="filter-label">Max Price (৳)</span>
          <input
            type="number"
            name="maxPrice"
            min="0"
            step="100"
            value={maxPrice}
            onChange={(event) => setMaxPrice(event.target.value)}
            placeholder="Any"
            className="filter-input"
          />
        </label>

        <label className="filter-field">
          <span className="filter-label">Availability</span>
          <select
            name="available"
            value={available}
            onChange={(event) => setAvailable(event.target.value)}
            className="filter-input"
          >
            <option value="">Any Availability</option>
            <option value="true">Available</option>
            <option value="false">Unavailable</option>
          </select>
        </label>

        <label className="filter-field">
          <span className="filter-label">Sort By</span>
          <select
            name="sort"
            value={sort}
            onChange={(event) => setSort(event.target.value as ServiceSort)}
            className="filter-input"
          >
            <option value="name_asc">Name: A–Z</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="newest">Newest First</option>
            <option value="relevant">Most Relevant</option>
          </select>
        </label>

        <button
          type="button"
          className="filter-reset-button"
          onClick={resetFilters}
        >
          <RotateCcw size={15} aria-hidden="true" />
          Reset Filters
        </button>
      </div>
    </form>
  );
}
