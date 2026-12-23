import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BadgeCheck,
  ChevronRight,
  LockKeyhole,
  Minus,
  Plus,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";

import AddToCartButton from "@/components/AddToCartButton";
import Comments from "@/components/Comments";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import RotatingBadge from "@/components/RotatingBadge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  API_URL,
  type Product,
  cleanDescription,
  displayName,
  formatINR,
  getCategory,
  productTone,
} from "@/lib/catalog";

const perks = [
  {
    icon: Truck,
    title: "Free delivery on orders over ₹500",
    copy: "Tracked delivery, straight to your door.",
  },
  {
    icon: ShieldCheck,
    title: "1-year warranty included",
    copy: "Covered against manufacturing surprises.",
  },
  {
    icon: LockKeyhole,
    title: "Secure Razorpay checkout",
    copy: "UPI, cards and net banking supported.",
  },
];

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setProduct(null);
    setQuantity(1);

    if (!id) {
      setLoading(false);
      return;
    }

    axios
      .get(`${API_URL}/product/details/${id}`)
      .then((res) => {
        if (!active) return;
        setProduct(res.data?.product ?? null);
      })
      .catch((err) => {
        if (!active) return;
        console.error(err);
        setProduct(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  const name = product ? displayName(product.name) : "Product";
  const category = product ? getCategory(product) : "Everyday";
  const tone = product ? productTone(product.id) : "#EAE3D5";
  const mrp = product ? Math.round(product.price * 1.2) : 0;
  const sku = id ? id.slice(-6).toUpperCase() : "MM";

  return (
    <div className="min-h-screen bg-paper">
      <Navbar />

      <main className="shell pt-8 lg:pt-12">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-muted-foreground"
        >
          <Link to="/" className="transition-colors hover:text-ink">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link to="/products" className="transition-colors hover:text-ink">
            Collection
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="truncate text-ink">{loading ? "Loading..." : name}</span>
        </nav>

        {loading ? (
          <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-12">
            <div>
              <Skeleton className="aspect-[4/3] w-full rounded-[2.5rem] sm:aspect-[5/4]" />
            </div>
            <div className="space-y-5">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-16 w-4/5" />
              <Skeleton className="h-8 w-48 rounded-full" />
              <Skeleton className="h-14 w-56" />
              <div className="space-y-3 pt-4">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
              </div>
              <Skeleton className="mt-4 h-14 w-full rounded-full" />
              <div className="space-y-2.5 pt-3">
                <Skeleton className="h-[72px] w-full rounded-2xl" />
                <Skeleton className="h-[72px] w-full rounded-2xl" />
                <Skeleton className="h-[72px] w-full rounded-2xl" />
              </div>
            </div>
          </div>
        ) : !product ? (
          <div className="mx-auto mt-16 flex max-w-xl flex-col items-center rounded-[2.5rem] border border-dashed border-line bg-cream/70 px-6 py-16 text-center">
            <div className="grid h-20 w-20 place-items-center rounded-full bg-[#FF5A2A] text-[#171512]">
              <Sparkles className="h-8 w-8" strokeWidth={1.8} />
            </div>
            <h1 className="display mt-6 text-4xl leading-none">
              This object has <em className="italic">wandered off.</em>
            </h1>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
              The product you're looking for may have moved or is no longer part of
              the current edit.
            </p>
            <Button asChild size="lg" className="mt-7">
              <Link to="/products">
                Back to the collection
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        ) : (
          <>
            <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-16">
              {/* Visual */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <div
                  className="relative overflow-hidden rounded-[2.5rem] p-3.5 sm:p-7"
                  style={{ backgroundColor: tone }}
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] sm:aspect-[5/4]">
                    <img
                      src={product.imageUrl}
                      alt={name}
                      className="h-full w-full object-cover mix-blend-multiply transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </div>

                  <span className="absolute left-6 top-6 inline-flex items-center gap-1.5 rounded-full bg-[#FBF8F0]/90 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#171512] backdrop-blur sm:left-10 sm:top-10">
                    <Sparkles className="h-3.5 w-3.5 text-[#FF5A2A]" />
                    {category} / In the edit
                  </span>

                  <div className="absolute bottom-6 right-6 hidden h-24 w-24 place-items-center rounded-full bg-[#171512] p-2 text-[#F4EFE6] shadow-lg sm:grid sm:bottom-10 sm:right-10">
                    <RotatingBadge className="h-full w-full" />
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2 px-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  <span className="h-1.5 w-1.5 rounded-full bg-tangerine" />
                  Ref {sku}
                  <span className="text-line">/</span>
                  Curated by Modern Mart
                </div>
              </motion.div>

              {/* Info */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="lg:sticky lg:top-28">
                  <p className="eyebrow text-cobalt dark:text-acid">
                    {category} / Modern Mart edit
                  </p>
                  <h1 className="display mt-4 text-5xl leading-[0.92] sm:text-6xl">
                    {name}
                  </h1>

                  <div className="mt-5 flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-cream px-3.5 py-2 text-xs font-semibold text-ink">
                      <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2743F0] opacity-60 dark:bg-[#DDF45B]" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2743F0] dark:bg-[#DDF45B]" />
                      </span>
                      In stock
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-cream px-3.5 py-2 text-xs font-semibold text-ink">
                      <BadgeCheck className="h-3.5 w-3.5" />
                      Community notes
                    </span>
                  </div>

                  <div className="mt-7 flex flex-wrap items-end gap-x-3 gap-y-2 border-b border-line pb-7">
                    <span className="font-display text-5xl leading-none tabular-nums">
                      {formatINR(product.price)}
                    </span>
                    <span className="pb-1 text-base text-muted-foreground line-through">
                      {formatINR(mrp)}
                    </span>
                    <span className="mb-1 rounded-full bg-[#DDF45B] px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#171512]">
                      You save {formatINR(mrp - product.price)}
                    </span>
                  </div>

                  <div className="mt-6">
                    <h2 className="eyebrow text-[10.5px] text-muted-foreground">
                      The details
                    </h2>
                    <p className="mt-3 text-[15px] leading-[1.8] text-ink/80">
                      {cleanDescription(product.description)}
                    </p>
                  </div>

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <div className="inline-flex h-14 shrink-0 items-center justify-between rounded-full border border-line bg-cream p-1.5 sm:w-36">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        disabled={quantity <= 1}
                        onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                        className="grid h-11 w-11 place-items-center rounded-full text-ink transition hover:bg-subtle disabled:opacity-30"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-8 text-center text-base font-bold tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        disabled={quantity >= 10}
                        onClick={() => setQuantity((prev) => Math.min(10, prev + 1))}
                        className="grid h-11 w-11 place-items-center rounded-full text-ink transition hover:bg-subtle disabled:opacity-30"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    <AddToCartButton
                      id={product.id}
                      quantity={quantity}
                      label={quantity > 1 ? `Add ${quantity} to bag` : "Add to bag"}
                      className="flex-1"
                    />
                  </div>

                </div>
              </motion.div>
            </div>

            <div className="mt-12 grid gap-3 sm:grid-cols-3">
              {perks.map((perk) => (
                <div
                  key={perk.title}
                  className="flex items-start gap-3.5 rounded-[1.5rem] border border-line bg-cream/70 p-5"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-paper text-ink">
                    <perk.icon className="h-[18px] w-[18px]" />
                  </span>
                  <div>
                    <p className="text-sm font-bold leading-snug text-ink">
                      {perk.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {perk.copy}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <section className="mt-20 border-t border-line pt-12 lg:mt-24 lg:pt-16">
              <Comments productId={id} />
            </section>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default ProductDetails;
