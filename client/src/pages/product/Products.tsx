import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { Link, useSearchParams } from "react-router-dom";
import { useRecoilState } from "recoil";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  Search,
  SearchX,
  SquarePlus,
  X,
} from "lucide-react";

import CardSkeleton from "@/components/CardSkeleton";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import {
  ADMIN_TOKEN_KEY,
  API_URL,
  CATEGORIES,
  type Category,
  getCategory,
} from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { productState } from "@/store/product";

type SortKey = "featured" | "price-asc" | "price-desc" | "name";

const sortOptions: { value: SortKey; label: string }[] = [
  { value: "featured", label: "Featured first" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "name", label: "Name: A to Z" },
];

const Products = () => {
  const [products, setProducts] = useRecoilState(productState);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [sort, setSort] = useState<SortKey>("featured");
  const [searchParams, setSearchParams] = useSearchParams();
  const admin = Boolean(localStorage.getItem(ADMIN_TOKEN_KEY));

  const categoryParam = searchParams.get("category");
  const activeCategory: Category = (
    CATEGORIES as readonly string[]
  ).includes(categoryParam ?? "")
    ? (categoryParam as Category)
    : "All";
  const focusSearch = searchParams.get("focus") === "search";

  useEffect(() => {
    let active = true;
    setLoading(true);

    axios
      .get(`${API_URL}/product`)
      .then((res) => {
        if (!active) return;
        setProducts(res.data ?? []);
      })
      .catch((err) => {
        if (!active) return;
        console.error(err);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [setProducts]);

  const setCategory = (category: Category) => {
    const next = new URLSearchParams(searchParams);
    next.delete("focus");
    if (category === "All") {
      next.delete("category");
    } else {
      next.set("category", category);
    }
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setSearchTerm("");
    setSort("featured");
    setSearchParams({}, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    const list = products.filter((product) => {
      const matchesCategory =
        activeCategory === "All" || getCategory(product) === activeCategory;
      const matchesQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });

    const sorted = [...list];
    switch (sort) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "name":
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }
    return sorted;
  }, [products, activeCategory, searchTerm, sort]);

  const hasFilters = activeCategory !== "All" || searchTerm.trim() !== "";

  return (
    <div className="min-h-screen bg-paper">
      <Navbar />

      <main>
        <section className="shell pt-8 lg:pt-12">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground"
          >
            <Link to="/" className="transition-colors hover:text-ink">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-ink">Collection</span>
          </nav>

          <div className="mt-7 flex flex-col gap-8 border-b border-line pb-10 lg:flex-row lg:items-end lg:justify-between">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="eyebrow text-cobalt dark:text-acid">The full collection</p>
              <h1 className="display mt-3 text-[clamp(3.2rem,8vw,6.6rem)] leading-[0.86]">
                Good things,
                <br />
                <em className="italic">all in one place.</em>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-sm lg:pb-1"
            >
              <p className="text-base leading-relaxed text-muted-foreground">
                Thoughtfully chosen objects for sound, work, style and everything in
                between.{" "}
                {loading
                  ? "Gathering the current edit..."
                  : `${products.length} pieces in the current edit.`}
              </p>
              {admin && (
                <Button asChild variant="tangerine" size="lg" className="mt-5">
                  <Link to="/admin/add">
                    <SquarePlus className="h-4 w-4" />
                    Add a product
                  </Link>
                </Button>
              )}
            </motion.div>
          </div>

          {/* Controls */}
          <div className="mt-8 flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
              <div className="flex h-12 w-full items-center gap-2.5 rounded-full border border-line bg-cream pl-4 pr-2 transition-colors focus-within:border-ink sm:w-72">
                <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
                <input
                  type="text"
                  value={searchTerm}
                  autoFocus={focusSearch}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Search the collection..."
                  aria-label="Search the collection"
                  className="h-full min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-muted-foreground/60"
                />
                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => setSearchTerm("")}
                    aria-label="Clear search"
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-muted-foreground transition hover:bg-subtle hover:text-ink"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              <div className="no-scrollbar -mx-1 flex items-center gap-2 overflow-x-auto px-1 py-1">
                {CATEGORIES.map((category) => {
                  const active = category === activeCategory;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setCategory(category)}
                      className={cn(
                        "h-10 shrink-0 rounded-full border px-4 text-sm font-semibold transition-all duration-300",
                        active
                          ? "border-ink bg-ink text-paper"
                          : "border-line bg-cream text-muted-foreground hover:border-ink hover:text-ink"
                      )}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between gap-4">
              <span className="hidden whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground sm:inline">
                {loading
                  ? "Loading..."
                  : `${filteredProducts.length} of ${products.length} shown`}
              </span>

              <div className="relative w-full sm:w-auto">
                <label htmlFor="sort-products" className="sr-only">
                  Sort products
                </label>
                <select
                  id="sort-products"
                  value={sort}
                  onChange={(event) => setSort(event.target.value as SortKey)}
                  className="h-12 w-full cursor-pointer appearance-none rounded-full border border-line bg-cream pl-5 pr-11 text-sm font-semibold text-ink outline-none transition-colors hover:border-ink focus:border-ink focus:ring-4 focus:ring-ink/10 sm:w-[210px]"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              </div>
            </div>
          </div>
        </section>

        {/* Product grid */}
        <section className="shell pb-8 pt-10 lg:pt-14">
          {loading ? (
            <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              <CardSkeleton count={6} />
            </div>
          ) : filteredProducts.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mx-auto flex max-w-2xl flex-col items-center rounded-[2.5rem] border border-dashed border-line bg-cream/70 px-6 py-16 text-center"
            >
              <div className="grid h-20 w-20 place-items-center rounded-full bg-[#FF5A2A] text-[#171512]">
                <SearchX className="h-8 w-8" strokeWidth={1.8} />
              </div>
              <h2 className="display mt-6 text-4xl leading-none">
                Nothing here — <em className="italic">yet.</em>
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                {hasFilters
                  ? "We couldn't find a match for that combination. Try a different search or clear the filters to see everything."
                  : "The shelves are being restocked. Check back soon for something new."}
              </p>
              {hasFilters && (
                <Button type="button" size="lg" onClick={resetFilters} className="mt-7">
                  Clear search & filters
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              )}
            </motion.div>
          ) : (
            <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Products;
