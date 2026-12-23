import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Asterisk } from "lucide-react";

import Navbar from "@/components/Navbar";
import RotatingBadge from "@/components/RotatingBadge";
import { cn } from "@/lib/utils";

type AsideTone = "cobalt" | "acid" | "ink";

interface AuthLayoutProps {
  eyebrow: string;
  title: ReactNode;
  subtitle: string;
  asideTone: AsideTone;
  asideTag: string;
  asideIcon: ReactNode;
  asideTitle: ReactNode;
  asideCopy: string;
  asideNote: string;
  children: ReactNode;
  footer?: ReactNode;
}

const toneStyles: Record<
  AsideTone,
  { panel: string; accent: string; sub: string; icon: string; note: string }
> = {
  cobalt: {
    panel: "bg-[#2743F0] text-[#FBF8F0]",
    accent: "text-[#DDF45B]",
    sub: "text-[#FBF8F0]/70",
    icon: "border-white/20 bg-white/10",
    note: "border-white/15 bg-black/10",
  },
  acid: {
    panel: "bg-[#DDF45B] text-[#171512]",
    accent: "text-[#2743F0]",
    sub: "text-[#171512]/70",
    icon: "border-[#171512]/15 bg-[#171512]/5",
    note: "border-[#171512]/15 bg-[#171512]/5",
  },
  ink: {
    panel: "bg-[#14130F] text-[#F4EFE6]",
    accent: "text-[#FF5A2A]",
    sub: "text-[#F4EFE6]/65",
    icon: "border-white/15 bg-white/[0.06]",
    note: "border-white/15 bg-white/[0.04]",
  },
};

const AuthLayout = ({
  eyebrow,
  title,
  subtitle,
  asideTone,
  asideTag,
  asideIcon,
  asideTitle,
  asideCopy,
  asideNote,
  children,
  footer,
}: AuthLayoutProps) => {
  const tone = toneStyles[asideTone];

  return (
    <div className="min-h-screen bg-paper">
      <Navbar />
      <main className="shell py-8 lg:py-12">
        <div className="mx-auto max-w-[1200px] overflow-hidden rounded-[2.25rem] border border-line bg-cream shadow-card lg:rounded-[2.75rem]">
          <div className="grid lg:grid-cols-12">
            <aside
              className={cn(
                "relative hidden min-h-[680px] flex-col justify-between overflow-hidden p-10 lg:flex lg:col-span-5 xl:p-12",
                tone.panel
              )}
            >
              <div className="pointer-events-none absolute -right-28 -top-24 h-80 w-80 rounded-full border border-current opacity-15" />
              <div className="pointer-events-none absolute -right-12 -top-10 h-44 w-44 rounded-full border border-current opacity-10" />
              <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-current opacity-[0.07]" />
              <div className="dot-field pointer-events-none absolute bottom-24 right-8 h-24 w-24 opacity-30" />

              <div className="relative flex items-center justify-between">
                <span className="eyebrow">Modern Mart / {asideTag}</span>
                <Asterisk className={cn("h-7 w-7", tone.accent)} strokeWidth={2.2} />
              </div>

              <div className="relative">
                <span
                  className={cn(
                    "mb-8 grid h-14 w-14 place-items-center rounded-full border",
                    tone.icon,
                    tone.accent
                  )}
                >
                  {asideIcon}
                </span>
                <h2 className="display text-5xl leading-[0.93] xl:text-[3.75rem]">
                  {asideTitle}
                </h2>
                <p className={cn("mt-6 max-w-sm text-[15px] leading-relaxed", tone.sub)}>
                  {asideCopy}
                </p>
              </div>

              <div className="relative flex items-end justify-between gap-6">
                <div
                  className={cn(
                    "max-w-[230px] rounded-2xl border px-4 py-3.5 text-xs leading-relaxed",
                    tone.note,
                    tone.sub
                  )}
                >
                  {asideNote}
                </div>
                <RotatingBadge className="h-24 w-24 shrink-0" />
              </div>
            </aside>

            <section className="flex flex-col justify-center px-6 py-10 sm:px-10 lg:col-span-7 lg:px-14 lg:py-16 xl:px-20">
              <div className="mx-auto w-full max-w-[440px]">
                <p className="eyebrow text-cobalt dark:text-acid">{eyebrow}</p>
                <h1 className="display mt-3 text-5xl leading-[0.94] sm:text-[3.75rem]">
                  {title}
                </h1>
                <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
                  {subtitle}
                </p>

                <div className="mt-8">{children}</div>

                {footer && <div className="mt-6">{footer}</div>}
              </div>
            </section>
          </div>
        </div>

        <p className="mt-6 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-tight text-muted-foreground transition hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to the store
          </Link>
        </p>
      </main>
    </div>
  );
};

export default AuthLayout;
