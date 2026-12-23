import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useRecoilState } from "recoil";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Asterisk,
  BadgeCheck,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import RotatingBadge from "@/components/RotatingBadge";
import ProductCard from "@/components/ProductCard";
import CardSkeleton from "@/components/CardSkeleton";
import { Button } from "@/components/ui/button";
import {
  API_URL,
  CATEGORY_ART,
  HERO_IMAGE,
  USER_TOKEN_KEY,
  type NamedCategory,
  displayName,
  formatINR,
  getCategory,
} from "@/lib/catalog";
import { productState } from "@/store/product";

const ribbonWords = ["Curated objects", "Fair prices", "Easy to buy", "Everyday upgrades"];

const promises = [
  {
    icon: ShieldCheck,
    title: "Secure by design",
    description:
      "Every payment runs through Razorpay's encrypted checkout, so your details are handled with care from start to finish.",
  },
  {
    icon: Truck,
    title: "Delivery without the fine print",
    description:
      "Orders over ₹500 ship free. No minimum-basket gymnastics, no surprise fees at the last step.",
  },
  {
    icon: BadgeCheck,
    title: "Notes from real accounts",
    description:
      "No anonymous hype. Every review on a product comes from a signed-in member of the Modern Mart community.",
  },
];

const Home = () => {
  const [products, setProducts] = useRecoilState(productState);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem(USER_TOKEN_KEY);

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

  const heroProduct = products.find((product) => /speaker/i.test(product.name));
  const heroName = heroProduct ? displayName(heroProduct.name) : "Marshall Speaker";
  const heroPrice = heroProduct?.price ?? 10000;
  const heroImage = heroProduct?.imageUrl ?? HERO_IMAGE;
  const heroHref = heroProduct ? `/product/details/${heroProduct.id}` : "/products";

  const categoryImage = (category: NamedCategory, matcher?: RegExp) => {
    const matched = matcher
      ? products.find(
          (product) =>
            getCategory(product) === category && matcher.test(product.name)
        )
      : undefined;
    const fallback = products.find((product) => getCategory(product) === category);
    return matched?.imageUrl ?? fallback?.imageUrl ?? CATEGORY_ART[category];
  };

  const art = {
    Audio: categoryImage("Audio", /speaker/i),
    Wearables: categoryImage("Wearables", /watch 4|samsung/i),
    Workspace: categoryImage("Workspace", /keyboard/i),
    Everyday: categoryImage("Everyday", /bag/i),
  };

  return (
    <div className="min-h-screen bg-paper">
      <Navbar />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div className="absolute -left-32 top-12 h-[420px] w-[420px] rounded-full bg-[#F2CE6B]/35 blur-3xl dark:bg-[#F2CE6B]/10" />
            <div className="absolute right-[-12%] top-[-12%] h-[560px] w-[560px] rounded-full bg-[#BFCBFF]/55 blur-[110px] dark:bg-[#2743F0]/20" />
            <div className="dot-field absolute bottom-12 left-[5%] hidden h-24 w-36 opacity-40 lg:block" />
          </div>

          <div className="shell relative grid items-center gap-16 pb-16 pt-10 lg:grid-cols-12 lg:gap-8 lg:pb-24 lg:pt-16">
            <div className="lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-wrap items-center gap-x-5 gap-y-3"
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-cream px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink">
                  <span className="h-1.5 w-1.5 rounded-full bg-tangerine" />
                  Issue 04 — The daily edit
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  <Sparkles className="h-3.5 w-3.5 text-cobalt dark:text-acid" />
                  Curated for every day
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="display mt-7 text-[clamp(3.5rem,8.4vw,7.4rem)] leading-[0.84] tracking-[-0.045em]"
              >
                Objects
                <br />
                with a little
                <br />
                <span className="relative inline-block italic text-cobalt dark:text-acid">
                  more soul.
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 300 18"
                    fill="none"
                    preserveAspectRatio="none"
                    className="absolute -bottom-3 left-0 h-3.5 w-full text-tangerine"
                  >
                    <path
                      d="M4 12C58 4 118 4 166 9C208 13 252 12 296 5"
                      stroke="currentColor"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="mt-8 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg"
              >
                Thoughtfully chosen tech and everyday essentials — the things that
                make daily life feel a little more considered. Fair prices, honest
                notes, zero clutter.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
              >
                <Button asChild size="xl" className="group">
                  <Link to="/products">
                    Shop the collection
                    <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="xl">
                  <Link to="/#edit">
                    See what's trending
                    <ArrowDown className="h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
                className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4"
              >
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2.5">
                    {[
                      { letter: "A", bg: "#DDF45B" },
                      { letter: "M", bg: "#EDB7C5" },
                      { letter: "R", bg: "#BFCBFF" },
                      { letter: "K", bg: "#F2CE6B" },
                    ].map((avatar) => (
                      <span
                        key={avatar.letter}
                        className="grid h-9 w-9 place-items-center rounded-full border-2 border-paper font-display text-sm font-semibold text-[#171512]"
                        style={{ backgroundColor: avatar.bg }}
                      >
                        {avatar.letter}
                      </span>
                    ))}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-ink">Made for modern homes</p>
                    <p className="text-xs text-muted-foreground">
                      Curated objects, honest notes, zero clutter.
                    </p>
                  </div>
                </div>
                <div className="hidden h-10 w-px bg-line sm:block" />
                <div className="flex items-center gap-2.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line bg-cream">
                    <Truck className="h-4 w-4" />
                  </span>
                  <p className="text-xs leading-snug text-muted-foreground">
                    <span className="block font-bold text-ink">
                      Free delivery over ₹500
                    </span>
                    on every order, always
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Hero visual */}
            <div className="lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.94, rotate: 4 }}
                animate={{ opacity: 1, scale: 1, rotate: 1.5 }}
                transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="relative mx-auto w-full max-w-[540px] lg:ml-auto"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2.9rem] bg-cobalt/15 dark:bg-acid/10 sm:translate-x-6 sm:translate-y-6"
                />

                <div className="relative rounded-[2.75rem] border border-line bg-cream p-3 shadow-card sm:p-4">
                  <div className="relative overflow-hidden rounded-[2.15rem] bg-[#DDD5C6]">
                    <div className="aspect-[4/4.6] w-full sm:aspect-[4/4.3]">
                      <img
                        src={heroImage}
                        alt={`${heroName} — this week's featured object`}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#14130F]/70 via-transparent to-transparent" />

                    <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-[#FBF8F0]/90 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#171512] backdrop-blur">
                      <Asterisk className="h-3 w-3 text-[#FF5A2A]" strokeWidth={2.4} />
                      Editor's pick
                    </span>

                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-[1.4rem] bg-[#FBF8F0]/95 p-3.5 pl-5 shadow-lg backdrop-blur sm:bottom-5 sm:left-5 sm:right-5">
                      <div className="min-w-0">
                        <p className="hidden font-mono text-[9px] uppercase tracking-[0.18em] text-[#6E665B] sm:block">
                          Warm sound, timeless look
                        </p>
                        <p className="font-display text-xl leading-none text-[#171512] sm:mt-1 sm:text-2xl">
                          {heroName}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-3">
                        <span className="hidden font-display text-xl text-[#171512] sm:inline">
                          {formatINR(heroPrice)}
                        </span>
                        <Link
                          to={heroHref}
                          aria-label={`View ${heroName}`}
                          className="grid h-11 w-11 place-items-center rounded-full bg-[#171512] text-[#FBF8F0] transition-colors hover:bg-[#2743F0]"
                        >
                          <ArrowUpRight className="h-5 w-5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating note */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -left-3 bottom-[24%] z-20 hidden w-[215px] -rotate-[4deg] rounded-2xl border border-line bg-cream p-4 shadow-card sm:block lg:-left-10"
                >
                  <span className="eyebrow text-[9px] text-muted-foreground">
                    Why we picked it
                  </span>
                  <p className="mt-2 font-display text-[1.2rem] leading-[1.15] text-ink">
                    Big, warm sound in a timeless little box.
                  </p>
                  <Link
                    to={heroHref}
                    className="mt-3 inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-ink transition-colors hover:text-cobalt dark:hover:text-acid"
                  >
                    Take a closer look
                    <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </motion.div>

                {/* Acid sticker */}
                <div className="absolute -right-2 top-8 z-20 hidden h-24 w-24 rotate-[10deg] flex-col items-center justify-center rounded-full border-2 border-[#171512] bg-[#DDF45B] text-center font-mono text-[9px] font-medium uppercase leading-[1.45] tracking-[0.12em] text-[#171512] shadow-[4px_4px_0_#171512] sm:flex lg:-right-5">
                  New
                  <br />
                  season
                  <br />
                  drop
                </div>

              </motion.div>
            </div>
          </div>
        </section>

        {/* Marquee ribbon */}
        <div className="relative overflow-hidden py-3">
          <div className="-mx-4 -rotate-[1.2deg] border-y-2 border-[#171512] bg-[#DDF45B] py-3.5 text-[#171512]">
            <div className="flex w-max animate-marquee-slow items-center">
              {[0, 1].map((group) => (
                <div
                  key={group}
                  aria-hidden={group === 1}
                  className="flex shrink-0 items-center"
                >
                  {ribbonWords.map((word) => (
                    <span
                      key={`${group}-${word}`}
                      className="flex items-center gap-6 px-6 font-display text-2xl italic leading-none sm:text-3xl"
                    >
                      {word}
                      <Asterisk className="h-5 w-5" strokeWidth={2.2} />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* The Edit */}
        <section id="edit" className="scroll-mt-24 py-20 lg:py-28">
          <div className="shell">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="eyebrow text-cobalt dark:text-acid">
                  01 / Curated this week
                </p>
                <h2 className="display mt-3 text-5xl leading-[0.9] sm:text-6xl lg:text-7xl">
                  The <em className="italic">Edit.</em>
                </h2>
              </div>
              <div className="flex max-w-md flex-col items-start gap-4 md:items-end md:text-right">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Four objects we keep coming back to — useful, good-looking and
                  priced without the theatre.
                </p>
                <Link
                  to="/products"
                  className="group inline-flex items-center gap-2 text-sm font-bold text-ink transition-colors hover:text-cobalt dark:hover:text-acid"
                >
                  View all products
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-line bg-cream transition-all duration-300 group-hover:border-transparent group-hover:bg-ink group-hover:text-paper">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
              </div>
            </div>

            <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {loading ? (
                <CardSkeleton count={4} />
              ) : products.length > 0 ? (
                products
                  .slice(0, 4)
                  .map((product, index) => (
                    <ProductCard key={product.id} product={product} index={index} />
                  ))
              ) : (
                <div className="col-span-full rounded-[2rem] border border-dashed border-line bg-cream/60 px-6 py-14 text-center">
                  <h3 className="display text-3xl">
                    Restocking the <em className="italic">shelf.</em>
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">
                    The edit is taking a short breather. In the meantime, browse the
                    full collection.
                  </p>
                  <Button asChild className="mt-6">
                    <Link to="/products">
                      Visit the collection <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Shop by mood */}
        <section className="shell pb-20 lg:pb-28">
          <div className="flex flex-col gap-5 border-t border-line pt-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow text-cobalt dark:text-acid">02 / Shop by mood</p>
              <h2 className="display mt-3 text-5xl leading-[0.9] sm:text-6xl">
                Find your <em className="italic">aisle.</em>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground md:text-right">
              Four quick routes into the collection. Start with what you need — or
              what you didn't know you wanted.
            </p>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-12 lg:grid-rows-2">
            <Link
              to="/products?category=Audio"
              className="group relative flex min-h-[430px] flex-col overflow-hidden rounded-[2.25rem] bg-[#2743F0] p-7 text-[#FBF8F0] transition-transform duration-500 hover:-translate-y-1 sm:p-9 lg:col-span-6 lg:row-span-2"
            >
              <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/15" />
              <div className="pointer-events-none absolute -right-8 -top-12 h-44 w-44 rounded-full border border-white/10" />

              <div className="relative flex items-start justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#DDF45B]">
                  01 / Audio
                </span>
                <span className="grid h-11 w-11 place-items-center rounded-full border border-white/25 transition-all duration-300 group-hover:bg-[#DDF45B] group-hover:text-[#171512]">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </div>

              <h3 className="display relative mt-6 text-5xl leading-[0.9] sm:text-6xl">
                Sound,
                <br />
                <em className="italic text-[#DDF45B]">unfiltered.</em>
              </h3>
              <p className="relative mt-4 max-w-sm text-sm leading-relaxed text-[#FBF8F0]/70">
                Speakers, headphones and earbuds that make every playlist feel a
                little bigger.
              </p>

              <div className="relative mt-auto pt-10">
                <div className="relative ml-auto w-[88%] rotate-[-2deg] rounded-[1.9rem] bg-[#EAE3D5] p-3 transition-transform duration-500 group-hover:rotate-[-1deg] group-hover:scale-[1.02]">
                  <div className="aspect-[16/10] overflow-hidden rounded-[1.35rem]">
                    <img
                      src={art.Audio}
                      alt="Curated audio collection"
                      className="h-full w-full object-cover mix-blend-multiply"
                    />
                  </div>
                  <span className="absolute -left-4 top-5 rounded-full bg-[#FBF8F0] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#171512] shadow">
                    Editor's shelf
                  </span>
                </div>
                <RotatingBadge className="absolute -left-1 bottom-[-1rem] hidden h-24 w-24 text-[#FBF8F0] sm:grid" />
              </div>
            </Link>

            <Link
              to="/products?category=Wearables"
              className="group relative flex min-h-[300px] flex-col overflow-hidden rounded-[2.25rem] bg-[#DDF45B] p-7 text-[#171512] transition-transform duration-500 hover:-translate-y-1 lg:col-span-3"
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#171512]/60">
                  02 / Wearables
                </span>
                <span className="grid h-10 w-10 place-items-center rounded-full border border-[#171512]/20 transition-all duration-300 group-hover:bg-[#171512] group-hover:text-[#DDF45B]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
              <h3 className="display mt-6 text-4xl leading-[0.92]">
                Time,
                <br />
                <em className="italic">well kept.</em>
              </h3>
              <div className="mt-auto flex justify-end pt-7">
                <div className="h-32 w-32 rotate-3 rounded-[1.5rem] bg-[#F9F5EB] p-2 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-105">
                  <img
                    src={art.Wearables}
                    alt="Curated wearables collection"
                    className="h-full w-full object-cover mix-blend-multiply"
                  />
                </div>
              </div>
            </Link>

            <Link
              to="/products?category=Workspace"
              className="group relative flex min-h-[300px] flex-col overflow-hidden rounded-[2.25rem] bg-[#EDB7C5] p-7 text-[#171512] transition-transform duration-500 hover:-translate-y-1 lg:col-span-3"
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#171512]/60">
                  03 / Workspace
                </span>
                <span className="grid h-10 w-10 place-items-center rounded-full border border-[#171512]/20 transition-all duration-300 group-hover:bg-[#171512] group-hover:text-[#EDB7C5]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
              <h3 className="display mt-6 text-4xl leading-[0.92]">
                Desk,
                <br />
                <em className="italic">upgraded.</em>
              </h3>
              <div className="mt-auto flex justify-end pt-7">
                <div className="h-32 w-32 -rotate-3 rounded-[1.5rem] bg-[#F9F5EB] p-2 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105">
                  <img
                    src={art.Workspace}
                    alt="Curated workspace collection"
                    className="h-full w-full object-cover mix-blend-multiply"
                  />
                </div>
              </div>
            </Link>

            <Link
              to="/products?category=Everyday"
              className="group relative flex min-h-[230px] flex-col justify-between gap-6 overflow-hidden rounded-[2.25rem] bg-[#171512] p-7 text-[#F4EFE6] transition-transform duration-500 hover:-translate-y-1 sm:flex-row sm:items-end lg:col-span-6"
            >
              <div className="pointer-events-none absolute right-20 top-[-4rem] h-48 w-48 rounded-full bg-[#2743F0]/60 blur-2xl" />
              <div className="relative flex flex-1 flex-col justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#DDF45B]">
                  04 / Everyday
                </span>
                <div className="mt-7">
                  <h3 className="display text-4xl leading-[0.92] sm:text-5xl">
                    Carry,
                    <br />
                    <em className="italic text-[#FF5A2A]">lightly.</em>
                  </h3>
                  <p className="mt-3 max-w-[230px] text-sm leading-relaxed text-[#F4EFE6]/60">
                    Bags, layers and essentials that go wherever the day does.
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#F4EFE6]">
                    Explore everyday
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
              <div className="relative h-32 w-32 shrink-0 rotate-[-3deg] self-end rounded-[1.6rem] bg-[#EAE3D5] p-2.5 transition-transform duration-500 group-hover:rotate-[-1deg] group-hover:scale-105 sm:h-40 sm:w-40">
                <img
                  src={art.Everyday}
                  alt="Curated everyday essentials"
                  className="h-full w-full object-cover mix-blend-multiply"
                />
              </div>
            </Link>
          </div>
        </section>

        {/* Promise */}
        <section id="promise" className="scroll-mt-24 border-y border-line bg-cream/60">
          <div className="shell grid gap-12 py-20 lg:grid-cols-12 lg:py-28">
            <div className="lg:col-span-5">
              <p className="eyebrow text-cobalt dark:text-acid">
                03 / The Modern Mart promise
              </p>
              <h2 className="display mt-4 text-5xl leading-[0.9] sm:text-6xl">
                Less friction.
                <br />
                <em className="italic">More good stuff.</em>
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
                We sweat the small things — secure checkout, clear prices and
                reviews from real people — so all you have to do is find something
                you love.
              </p>
              <div className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-line bg-paper px-4 py-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[#DDF45B] text-[#171512]">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-bold text-ink">Payments secured by Razorpay</p>
                  <p className="text-xs text-muted-foreground">
                    UPI, cards and net banking supported.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              {promises.map((promise, index) => (
                <motion.div
                  key={promise.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="group grid grid-cols-[auto_1fr] items-start gap-5 border-t border-line py-7 last:border-b sm:grid-cols-[auto_1fr_auto] sm:gap-6"
                >
                  <span className="font-display text-3xl italic leading-none text-muted-foreground/70">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-[1.7rem] leading-tight tracking-[-0.02em] sm:text-[1.9rem]">
                      {promise.title}
                    </h3>
                    <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground">
                      {promise.description}
                    </p>
                  </div>
                  <span className="hidden h-12 w-12 place-items-center rounded-full border border-line bg-paper text-ink transition-all duration-300 group-hover:bg-ink group-hover:text-paper sm:grid">
                    <promise.icon className="h-5 w-5" />
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="shell py-20 lg:py-28">
          <div className="relative overflow-hidden rounded-[2.75rem] bg-[#2743F0] px-6 py-16 text-[#FBF8F0] sm:px-12 lg:px-20 lg:py-20">
            <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full border border-white/15" />
            <div className="pointer-events-none absolute -right-10 -top-10 h-64 w-64 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-[#FF5A2A]/30 blur-3xl" />

            <div className="relative grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="eyebrow text-[#DDF45B]">Ready when you are</p>
                <h2 className="display mt-4 text-5xl leading-[0.92] sm:text-6xl lg:text-7xl">
                  Your next favourite thing is{" "}
                  <em className="italic text-[#DDF45B]">one click away.</em>
                </h2>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-[#FBF8F0]/70">
                  Browse the full collection, or create an account to check out
                  faster and keep every order in one tidy place.
                </p>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Link
                    to="/products"
                    className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-[#FBF8F0] px-7 text-sm font-bold text-[#171512] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#DDF45B]"
                  >
                    Browse the collection
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to={token ? "/orders" : "/signup"}
                    className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-white/25 px-7 text-sm font-bold text-[#FBF8F0] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#DDF45B] hover:text-[#DDF45B]"
                  >
                    {token ? "View my orders" : "Create an account"}
                  </Link>
                </div>
              </div>

              <div className="relative hidden justify-center lg:col-span-4 lg:flex">
                <div className="relative grid h-56 w-56 place-items-center">
                  <div className="grid h-48 w-48 rotate-6 place-items-center rounded-full bg-[#FF5A2A] text-[#171512] shadow-[10px_10px_0_#14130F]">
                    <Asterisk className="h-24 w-24" strokeWidth={1.7} />
                  </div>
                  <div className="absolute -bottom-4 -right-2 grid h-28 w-28 place-items-center rounded-full bg-[#FBF8F0] p-2 text-[#171512] shadow-card">
                    <RotatingBadge className="h-full w-full" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
