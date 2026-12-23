import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useSetRecoilState } from "recoil";
import {
  ArrowUpRight,
  Asterisk,
  LogIn,
  LogOut,
  Menu,
  PackageCheck,
  Search,
  SquarePlus,
  UserPlus,
  X,
} from "lucide-react";

import Cart from "./Cart";
import Logo from "./Logo";
import { ModeToggle } from "./mode-toggle";
import UserDetails from "./UserDetails";
import { toast } from "./hooks/use-toast";
import { ADMIN_TOKEN_KEY, USER_TOKEN_KEY } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { cartOpenState, itemsState } from "@/store/cart";

const tickerItems = [
  "Free delivery over ₹500",
  "Secure payments with Razorpay",
  "Curated objects for every day",
  "Verified community reviews",
];

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Collection", to: "/products" },
  { label: "The Edit", to: "/#edit" },
  { label: "Our Promise", to: "/#promise" },
];

const Navbar = () => {
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem(USER_TOKEN_KEY)
  );
  const [isAdmin, setIsAdmin] = useState<boolean>(() =>
    Boolean(localStorage.getItem(ADMIN_TOKEN_KEY))
  );
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const setCartItems = useSetRecoilState(itemsState);
  const setCartOpen = useSetRecoilState(cartOpenState);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setToken(localStorage.getItem(USER_TOKEN_KEY));
    setIsAdmin(Boolean(localStorage.getItem(ADMIN_TOKEN_KEY)));
    setMobileMenuOpen(false);
  }, [location.pathname, location.search, location.hash]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const handleLogout = () => {
    localStorage.removeItem(USER_TOKEN_KEY);
    localStorage.removeItem(ADMIN_TOKEN_KEY);
    setCartItems([]);
    setCartOpen(false);
    setToken(null);
    setIsAdmin(false);
    setMobileMenuOpen(false);
    toast({
      title: "Signed out",
      description: "See you again soon.",
    });
    navigate("/");
  };

  const isActive = (to: string) => {
    if (to === "/") {
      return (
        location.pathname === "/" &&
        location.hash !== "#edit" &&
        location.hash !== "#promise"
      );
    }
    if (to === "/products") {
      return (
        location.pathname.startsWith("/products") ||
        location.pathname.startsWith("/product/")
      );
    }
    if (to === "/#edit") {
      return location.pathname === "/" && location.hash === "#edit";
    }
    if (to === "/#promise") {
      return location.pathname === "/" && location.hash === "#promise";
    }
    return location.pathname === to;
  };

  return (
    <>
      {/* Announcement ticker */}
      <div className="flex overflow-hidden bg-[#14130F] py-2.5 text-[#F4EFE6]">
        <div className="flex w-max animate-marquee items-center">
          {[0, 1].map((group) => (
            <div
              key={group}
              aria-hidden={group === 1}
              className="flex shrink-0 items-center"
            >
              {tickerItems.map((item) => (
                <span
                  key={`${group}-${item}`}
                  className="flex items-center gap-3 px-5 font-mono text-[9.5px] uppercase tracking-[0.18em]"
                >
                  <Asterisk className="h-3 w-3 text-[#FF5A2A]" strokeWidth={2.4} />
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-40 border-b bg-paper/85 backdrop-blur-xl transition-all duration-300",
          isScrolled
            ? "border-line shadow-[0_18px_40px_-32px_rgba(23,21,18,0.45)]"
            : "border-line/60"
        )}
      >
        <div className="shell flex h-[72px] items-center justify-between gap-3">
          <Logo />

          {/* Desktop nav */}
          <nav className="hidden items-center gap-0.5 rounded-full border border-line/80 bg-cream/80 p-1 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300",
                  isActive(link.to)
                    ? "bg-ink text-paper"
                    : "text-muted-foreground hover:text-ink"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <Link
              to="/products?focus=search"
              aria-label="Search the collection"
              title="Search"
              className="hidden h-11 w-11 items-center justify-center rounded-full border border-line bg-cream text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-ink lg:inline-flex"
            >
              <Search className="h-[18px] w-[18px]" />
            </Link>

            {token && (
              <Link
                to="/orders"
                aria-label="Your orders"
                title="Orders"
                className="hidden h-11 w-11 items-center justify-center rounded-full border border-line bg-cream text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-ink md:inline-flex"
              >
                <PackageCheck className="h-[18px] w-[18px]" />
              </Link>
            )}

            <Cart />
            <ModeToggle />

            {token ? (
              <>
                <div className="hidden md:block">
                  <UserDetails />
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  aria-label="Sign out"
                  title="Sign out"
                  className="hidden h-11 w-11 place-items-center rounded-full border border-line bg-cream text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-tangerine hover:text-tangerine md:grid"
                >
                  <LogOut className="h-[17px] w-[17px]" />
                </button>
              </>
            ) : isAdmin ? (
              <>
                <Link
                  to="/admin/add"
                  className="hidden h-11 items-center gap-1.5 rounded-full bg-tangerine px-4 text-sm font-bold text-[#171512] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ff7247] sm:inline-flex"
                >
                  <SquarePlus className="h-4 w-4" />
                  Add product
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  aria-label="Exit admin mode"
                  title="Exit admin mode"
                  className="hidden h-11 items-center gap-2 rounded-full border border-line bg-cream px-4 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-tangerine hover:text-tangerine md:inline-flex"
                >
                  <LogOut className="h-[17px] w-[17px]" />
                  Exit admin
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="hidden h-11 items-center px-2 text-sm font-semibold text-ink transition-colors hover:text-cobalt dark:hover:text-acid md:inline-flex"
                >
                  Sign in
                </Link>
                <Link
                  to="/signup"
                  className="hidden h-11 items-center gap-1.5 rounded-full bg-ink px-5 text-sm font-semibold text-paper transition-all duration-300 hover:bg-cobalt hover:text-white dark:hover:bg-acid dark:hover:text-[#171512] sm:inline-flex"
                >
                  Join us
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </>
            )}

            <button
              type="button"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="grid h-11 w-11 place-items-center rounded-full border border-line bg-cream text-ink transition hover:border-ink lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-[18px] w-[18px]" />
              ) : (
                <Menu className="h-[18px] w-[18px]" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-line bg-paper lg:hidden"
            >
              <div className="shell max-h-[calc(100vh-112px)] overflow-y-auto py-5">
                <nav className="flex flex-col">
                  {navLinks.map((link, index) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      onClick={() => setMobileMenuOpen(false)}
                      className={cn(
                        "flex items-center justify-between border-b border-line/70 py-4 font-display text-3xl leading-none tracking-[-0.03em] transition-colors",
                        isActive(link.to)
                          ? "text-cobalt dark:text-acid"
                          : "text-ink hover:text-cobalt dark:hover:text-acid"
                      )}
                    >
                      {link.label}
                      <span className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground">
                        0{index + 1}
                      </span>
                    </Link>
                  ))}
                </nav>

                <div className="mt-6 space-y-2.5">
                  {token ? (
                    <>
                      <UserDetails variant="row" />
                      <Link
                        to="/orders"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex w-full items-center gap-3 rounded-2xl border border-line bg-cream px-4 py-3.5 text-sm font-semibold text-ink transition hover:border-ink"
                      >
                        <PackageCheck className="h-[18px] w-[18px]" />
                        Your orders
                      </Link>
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="flex w-full items-center gap-3 rounded-2xl border border-line bg-cream px-4 py-3.5 text-sm font-semibold text-ink transition hover:border-tangerine hover:text-tangerine"
                      >
                        <LogOut className="h-[18px] w-[18px]" />
                        Sign out
                      </button>
                    </>
                  ) : isAdmin ? (
                    <>
                      <Link
                        to="/admin/add"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex w-full items-center gap-3 rounded-2xl bg-tangerine px-4 py-3.5 text-sm font-bold text-[#171512] transition hover:bg-[#ff7247]"
                      >
                        <SquarePlus className="h-[18px] w-[18px]" />
                        Add a product
                      </Link>
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="flex w-full items-center gap-3 rounded-2xl border border-line bg-cream px-4 py-3.5 text-sm font-semibold text-ink transition hover:border-tangerine hover:text-tangerine"
                      >
                        <LogOut className="h-[18px] w-[18px]" />
                        Exit admin mode
                      </button>
                    </>
                  ) : (
                    <div className="grid grid-cols-2 gap-2.5">
                      <Link
                        to="/login"
                        onClick={() => setMobileMenuOpen(false)}
                        className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-line bg-cream text-sm font-semibold text-ink transition hover:border-ink"
                      >
                        <LogIn className="h-4 w-4" />
                        Sign in
                      </Link>
                      <Link
                        to="/signup"
                        onClick={() => setMobileMenuOpen(false)}
                        className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-ink text-sm font-semibold text-paper transition hover:bg-cobalt hover:text-white dark:hover:bg-acid dark:hover:text-[#171512]"
                      >
                        <UserPlus className="h-4 w-4" />
                        Join us
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

export default Navbar;
