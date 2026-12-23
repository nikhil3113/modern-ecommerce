import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Pencil } from "lucide-react";

import AddToCartButton from "@/components/AddToCartButton";
import {
  ADMIN_TOKEN_KEY,
  PRODUCT_TONES,
  type Product,
  cleanDescription,
  displayName,
  formatINR,
  getCategory,
} from "@/lib/catalog";

interface ProductCardProps {
  product: Product;
  index?: number;
}

const ProductCard = ({ product, index = 0 }: ProductCardProps) => {
  const isAdmin = Boolean(localStorage.getItem(ADMIN_TOKEN_KEY));
  const category = getCategory(product);
  const tone = PRODUCT_TONES[index % PRODUCT_TONES.length];
  const name = displayName(product.name);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.06, 0.3), ease: [0.22, 1, 0.36, 1] }}
      className="group flex h-full flex-col"
    >
      <div
        className="relative overflow-hidden rounded-[1.9rem] p-3.5 sm:p-4"
        style={{ backgroundColor: tone }}
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-[1.3rem]">
          <Link
            to={`/product/details/${product.id}`}
            aria-label={`View ${name}`}
            className="block h-full w-full"
          >
            <img
              src={product.imageUrl}
              alt={name}
              loading="lazy"
              className="h-full w-full object-cover mix-blend-multiply transition-transform duration-700 ease-out group-hover:scale-[1.07]"
            />
          </Link>
        </div>

        <span className="pointer-events-none absolute left-6 top-6 z-10 inline-flex items-center gap-1.5 rounded-full bg-[#FBF8F0]/90 px-3 py-1.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.16em] text-[#171512] backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-[#171512]" />
          {category}
        </span>

        <span className="pointer-events-none absolute bottom-6 right-6 z-10 font-display text-3xl italic leading-none text-[#171512]/60">
          {String(index + 1).padStart(2, "0")}
        </span>

        {isAdmin && (
          <Link
            to={`/admin/update/${product.id}`}
            aria-label={`Edit ${name}`}
            title="Edit product"
            className="absolute right-6 top-6 z-20 grid h-9 w-9 place-items-center rounded-full bg-[#171512] text-[#FBF8F0] transition-all duration-300 hover:scale-105 hover:bg-[#2743F0]"
          >
            <Pencil className="h-3.5 w-3.5" />
          </Link>
        )}
      </div>

      <div className="flex flex-1 flex-col px-1 pt-5">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-[1.55rem] leading-[1.04] tracking-[-0.025em]">
            <Link
              to={`/product/details/${product.id}`}
              className="transition-colors duration-300 hover:text-cobalt dark:hover:text-acid"
            >
              {name}
            </Link>
          </h3>
          <p className="shrink-0 pt-0.5 font-display text-[1.4rem] leading-none tabular-nums">
            {formatINR(product.price)}
          </p>
        </div>

        <p className="mb-5 mt-2.5 line-clamp-2 min-h-[2.75rem] text-sm leading-relaxed text-muted-foreground">
          {cleanDescription(product.description)}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4">
          <Link
            to={`/product/details/${product.id}`}
            className="group/link inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-cobalt dark:hover:text-acid"
          >
            View details
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
          </Link>
          <AddToCartButton id={product.id} compact />
        </div>
      </div>
    </motion.article>
  );
};

export default ProductCard;
