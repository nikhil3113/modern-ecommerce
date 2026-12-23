import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { BadgeCheck, MessageSquarePlus, PenLine, Quote } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { API_URL, AVATAR_TONES, displayName } from "@/lib/catalog";

interface CommentsProps {
  productId: string | undefined;
}

interface Review {
  id?: string;
  content: string;
  headline: string;
  createdAt: string;
  user: {
    username: string;
  };
}

const Comments = ({ productId }: CommentsProps) => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!productId) {
      setLoading(false);
      return;
    }

    let active = true;
    setLoading(true);

    axios
      .get(`${API_URL}/comment/${productId}`)
      .then((res) => {
        if (!active) return;
        setReviews(res.data.comments ?? []);
      })
      .catch((err) => {
        if (!active) return;
        console.error(err);
        setReviews([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [productId]);

  return (
    <div>
      <div className="flex flex-col gap-5 border-b border-line pb-7 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow text-cobalt dark:text-acid">Field notes</p>
          <h2 className="display mt-2.5 text-4xl leading-[0.95] sm:text-5xl">
            What people are <em className="italic">saying.</em>
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            {loading
              ? "Gathering notes from the community..."
              : reviews.length === 0
                ? "No notes yet — yours could be the first."
                : `${reviews.length} ${reviews.length === 1 ? "note" : "notes"} from the Modern Mart community.`}
          </p>
        </div>
        <Button asChild size="lg" className="w-full sm:w-auto">
          <Link to={`/product/create-review/${productId}`}>
            <PenLine className="h-4 w-4" />
            Write a review
          </Link>
        </Button>
      </div>

      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="card-paper p-6">
                <div className="flex items-center gap-3">
                  <Skeleton className="h-11 w-11 rounded-full" />
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-28" />
                    <Skeleton className="h-3 w-20" />
                  </div>
                </div>
                <Skeleton className="mt-6 h-6 w-10" />
                <Skeleton className="mt-3 h-7 w-3/4" />
                <Skeleton className="mt-3 h-4 w-full" />
                <Skeleton className="mt-2 h-4 w-5/6" />
              </div>
            ))}
          </motion.div>
        ) : reviews.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 flex flex-col items-center rounded-[2rem] border border-dashed border-line bg-cream/70 px-6 py-14 text-center"
          >
            <div className="grid h-20 w-20 place-items-center rounded-full bg-[#DDF45B] text-[#171512]">
              <MessageSquarePlus className="h-8 w-8" strokeWidth={1.8} />
            </div>
            <h3 className="display mt-6 text-3xl">
              No field notes <em className="italic">yet.</em>
            </h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
              Owned this for a while? Share the details that would help the next
              person decide.
            </p>
            <Button asChild size="lg" className="mt-7">
              <Link to={`/product/create-review/${productId}`}>
                <PenLine className="h-4 w-4" />
                Be the first to review
              </Link>
            </Button>
          </motion.div>
        ) : (
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review, index) => {
              const name = displayName(review.user?.username || "Modern Mart shopper");
              const initial = name.charAt(0).toUpperCase();
              const tone = AVATAR_TONES[name.charCodeAt(0) % AVATAR_TONES.length];
              const date = new Date(review.createdAt).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
              });

              return (
                <motion.article
                  key={`${review.createdAt}-${index}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, delay: Math.min(index * 0.07, 0.3) }}
                  className="flex h-full flex-col rounded-[1.85rem] border border-line bg-cream p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-11 w-11">
                        <AvatarFallback
                          style={{ backgroundColor: tone }}
                          className="font-display text-lg font-semibold text-[#171512]"
                        >
                          {initial}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-bold leading-tight text-ink">{name}</p>
                        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                          {date}
                        </p>
                      </div>
                    </div>
                    <BadgeCheck
                      className="h-5 w-5 shrink-0 text-cobalt dark:text-acid"
                      aria-label="Verified account"
                    />
                  </div>

                  <Quote className="mt-6 h-6 w-6 text-cobalt/35 dark:text-acid/45" />
                  <h3 className="mt-3 font-display text-[1.6rem] leading-[1.08] tracking-[-0.02em]">
                    {displayName(review.headline || "A welcome addition")}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                    {review.content}
                  </p>

                  <div className="mt-auto pt-6">
                    <div className="flex items-center gap-2 border-t border-line pt-4 text-[10px] font-mono uppercase tracking-[0.16em] text-muted-foreground">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#DDF45B]" />
                      Verified account
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Comments;
