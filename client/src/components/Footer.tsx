import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, BadgeCheck, ShieldCheck, Truck } from "lucide-react";

import Logo from "@/components/Logo";
import { toast } from "@/components/hooks/use-toast";

const shopLinks = [
  { label: "All objects", to: "/products" },
  { label: "Audio", to: "/products?category=Audio" },
  { label: "Wearables", to: "/products?category=Wearables" },
  { label: "Workspace", to: "/products?category=Workspace" },
  { label: "Everyday", to: "/products?category=Everyday" },
];

const accountLinks = [
  { label: "Your orders", to: "/orders" },
  { label: "Sign in", to: "/login" },
  { label: "Create account", to: "/signup" },
  { label: "Admin studio", to: "/admin" },
];

const promises = [
  { icon: ShieldCheck, label: "Secure Razorpay checkout" },
  { icon: Truck, label: "Free delivery over ₹500" },
  { icon: BadgeCheck, label: "Verified community reviews" },
];

const Footer = () => {
  const [email, setEmail] = useState("");
  const year = new Date().getFullYear();

  const handleSubscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) return;
    toast({
      title: "You're on the list",
      description: "Look out for the next edit in your inbox.",
      variant: "success",
    });
    setEmail("");
  };

  return (
    <footer className="relative mt-24 overflow-hidden bg-[#14130F] text-[#F4EFE6]">
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full border border-white/10" />
      <div className="pointer-events-none absolute right-[-4rem] top-[-5rem] h-80 w-80 rounded-full bg-[#2743F0]/30 blur-3xl" />

      <div className="shell relative pt-16 lg:pt-20">
        <div className="grid gap-10 border-b border-white/10 pb-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow text-[#DDF45B]">The Sunday list</p>
            <h2 className="display mt-4 text-5xl leading-[0.92] sm:text-6xl">
              Good finds,
              <br />
              <em className="italic text-[#FF5A2A]">once a week.</em>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="max-w-md text-sm leading-relaxed text-[#F4EFE6]/65">
              New arrivals, restocks and thoughtful picks — no noise, just
              objects worth knowing about.
            </p>
            <form
              onSubmit={handleSubscribe}
              className="mt-5 flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] p-1.5 pl-5 transition-colors focus-within:border-[#DDF45B]"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                aria-label="Email address for the newsletter"
                className="min-w-0 flex-1 bg-transparent text-sm text-[#F4EFE6] outline-none placeholder:text-[#F4EFE6]/35"
              />
              <button
                type="submit"
                className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full bg-[#DDF45B] px-5 text-sm font-bold text-[#171512] transition-colors hover:bg-[#FF5A2A]"
              >
                Join
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>

        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo tone="light" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#F4EFE6]/60">
              A small, considered store for the things you reach for every day.
              Easy to browse, easy to buy, easy to love.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F4EFE6]/70">
              <span className="h-1.5 w-1.5 rounded-full bg-[#DDF45B]" />
              Curated in India
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="eyebrow text-[#F4EFE6]/45">Shop</h3>
            <ul className="mt-5 space-y-3">
              {shopLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-[#F4EFE6]/75 transition-colors hover:text-[#DDF45B]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="eyebrow text-[#F4EFE6]/45">Account</h3>
            <ul className="mt-5 space-y-3">
              {accountLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-[#F4EFE6]/75 transition-colors hover:text-[#DDF45B]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="eyebrow text-[#F4EFE6]/45">The promise</h3>
            <ul className="mt-5 space-y-4">
              {promises.map((promise) => (
                <li key={promise.label} className="flex items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-[#DDF45B]">
                    <promise.icon className="h-4 w-4" />
                  </span>
                  <span className="text-sm text-[#F4EFE6]/75">{promise.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-6 text-xs text-[#F4EFE6]/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Modern Mart. Made for better everyday things.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>Privacy</span>
            <span>Terms</span>
            <span className="inline-flex items-center gap-1.5 text-[#F4EFE6]/70">
              <ShieldCheck className="h-4 w-4 text-[#DDF45B]" />
              Razorpay secured
            </span>
          </div>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="pointer-events-none -mb-[1.9vw] select-none whitespace-nowrap text-center font-display text-[11.3vw] font-semibold leading-[0.72] tracking-[-0.06em] text-[#F4EFE6]/[0.055]"
      >
        MODERN MART
      </p>
    </footer>
  );
};

export default Footer;
