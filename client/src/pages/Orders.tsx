import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  ReceiptText,
  ShoppingBag,
} from "lucide-react";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  API_URL,
  USER_TOKEN_KEY,
  formatINR,
  productTone,
} from "@/lib/catalog";

interface OrderItem {
  id?: string;
  quantity: number;
  product?: {
    id?: string;
    name: string;
    imageUrl: string;
    price?: number;
  };
}

interface Order {
  id: string;
  totalAmount: number;
  createdAt: string;
  cart?: {
    items?: OrderItem[];
  };
}

const Orders = () => {
  const token = localStorage.getItem(USER_TOKEN_KEY);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(Boolean(token));

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }

    let active = true;
    setLoading(true);

    axios
      .get(`${API_URL}/order`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        if (!active) return;
        setOrders(res.data?.data ?? []);
      })
      .catch((err) => {
        if (!active) return;
        console.error(err);
        setOrders([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [token]);

  const totalSpent = orders.reduce((sum, order) => sum + order.totalAmount, 0);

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
            <span className="text-ink">Orders</span>
          </nav>

          <div className="mt-7 flex flex-col gap-8 border-b border-line pb-10 lg:flex-row lg:items-end lg:justify-between">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="eyebrow text-cobalt dark:text-acid">Your archive</p>
              <h1 className="display mt-3 text-[clamp(3.2rem,7.5vw,6.2rem)] leading-[0.88]">
                Order <em className="italic">history.</em>
              </h1>
              <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
                Every confirmed order, tucked away in one tidy place. Keep it for
                your records or simply to remember the good find.
              </p>
            </motion.div>

            {!loading && orders.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-2 gap-3"
              >
                <div className="rounded-[1.5rem] border border-line bg-cream px-6 py-5">
                  <p className="eyebrow text-[9.5px] text-muted-foreground">
                    Orders placed
                  </p>
                  <p className="mt-2.5 font-display text-4xl leading-none">
                    {orders.length}
                  </p>
                </div>
                <div className="rounded-[1.5rem] border border-line bg-[#DDF45B] px-6 py-5 text-[#171512]">
                  <p className="eyebrow text-[9.5px] text-[#171512]/60">
                    Total spent
                  </p>
                  <p className="mt-2.5 font-display text-4xl leading-none tabular-nums">
                    {formatINR(totalSpent)}
                  </p>
                </div>
              </motion.div>
            )}
          </div>
        </section>

        <section className="shell pb-8 pt-10 lg:pt-14">
          {loading ? (
            <div className="grid gap-6 md:grid-cols-2">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="rounded-[2rem] border border-line bg-cream p-6 sm:p-7">
                  <div className="flex items-start justify-between border-b border-dashed border-line pb-5">
                    <div className="space-y-3">
                      <Skeleton className="h-3 w-24" />
                      <Skeleton className="h-8 w-32" />
                    </div>
                    <Skeleton className="h-8 w-20 rounded-full" />
                  </div>
                  <div className="flex items-end justify-between py-6">
                    <Skeleton className="h-5 w-36" />
                    <Skeleton className="h-9 w-28" />
                  </div>
                  <div className="flex items-center justify-between border-t border-line pt-5">
                    <Skeleton className="h-8 w-36" />
                    <Skeleton className="h-10 w-10 rounded-full" />
                  </div>
                </div>
              ))}
            </div>
          ) : orders.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mx-auto flex max-w-2xl flex-col items-center rounded-[2.5rem] border border-dashed border-line bg-cream/70 px-6 py-16 text-center"
            >
              <div className="relative grid h-24 w-24 place-items-center rounded-full bg-[#FF5A2A] text-[#171512]">
                <ShoppingBag className="h-9 w-9" strokeWidth={1.8} />
                <span className="absolute -right-1 -top-1 h-7 w-7 rounded-full border-4 border-paper bg-[#DDF45B]" />
              </div>
              <h2 className="display mt-6 text-4xl leading-none">
                Nothing here <em className="italic">yet.</em>
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                {token
                  ? "When you place your first order, it will appear here with all the details you need."
                  : "Sign in to see your order history, or start exploring the collection to find your first great thing."}
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg">
                  <Link to={token ? "/products" : "/login"}>
                    {token ? "Explore the collection" : "Sign in"}
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </Button>
                {!token && (
                  <Button asChild size="lg" variant="outline">
                    <Link to="/products">Browse products</Link>
                  </Button>
                )}
              </div>
            </motion.div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {orders.map((order, index) => {
                const items = order.cart?.items ?? [];
                const itemsWithImages = items.filter((item) => item.product?.imageUrl);
                const itemCount = items.reduce(
                  (sum, item) => sum + (item.quantity ?? 0),
                  0
                );
                const code = order.id ? order.id.slice(-6).toUpperCase() : "------";
                const date = new Date(order.createdAt).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                });

                return (
                  <motion.article
                    key={order.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: Math.min(index * 0.07, 0.3),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group relative overflow-hidden rounded-[2rem] border border-line bg-cream p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-card sm:p-7"
                  >
                    <div className="flex items-start justify-between gap-4 border-b border-dashed border-line pb-5">
                      <div>
                        <p className="eyebrow text-[9.5px] text-muted-foreground">
                          Order number
                        </p>
                        <p className="mt-1.5 font-display text-[2rem] leading-none">
                          #{code}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DDF45B] px-3 py-1.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.14em] text-[#171512]">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Paid
                      </span>
                    </div>

                    <div className="flex items-end justify-between gap-4 py-6">
                      <div>
                        <p className="eyebrow text-[9.5px] text-muted-foreground">
                          Placed on
                        </p>
                        <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-ink">
                          <CalendarDays className="h-4 w-4 text-muted-foreground" />
                          {date}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="eyebrow text-[9.5px] text-muted-foreground">
                          Total
                        </p>
                        <p className="mt-1 font-display text-4xl leading-none tabular-nums">
                          {formatINR(order.totalAmount)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4 border-t border-line pt-5">
                      {itemsWithImages.length > 0 ? (
                        <div className="flex items-center gap-3">
                          <div className="flex -space-x-2.5">
                            {itemsWithImages.slice(0, 4).map((item, itemIndex) => (
                              <span
                                key={item.id ?? itemIndex}
                                className="h-9 w-9 overflow-hidden rounded-full border-2 border-cream p-0.5"
                                style={{
                                  backgroundColor: productTone(
                                    item.product?.id ?? itemIndex
                                  ),
                                }}
                              >
                                <img
                                  src={item.product?.imageUrl}
                                  alt={item.product?.name ?? "Order item"}
                                  className="h-full w-full rounded-full object-cover mix-blend-multiply"
                                />
                              </span>
                            ))}
                          </div>
                          <span className="text-xs font-medium text-muted-foreground">
                            {itemCount} {itemCount === 1 ? "item" : "items"}
                          </span>
                        </div>
                      ) : (
                        <span className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                          <ReceiptText className="h-4 w-4" />
                          Payment confirmed via Razorpay
                        </span>
                      )}

                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line transition-colors duration-300 group-hover:border-transparent group-hover:bg-ink group-hover:text-paper">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Orders;
