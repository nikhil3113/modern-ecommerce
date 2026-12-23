import { useEffect } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { useRecoilState, useSetRecoilState } from "recoil";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from "lucide-react";

import Payment from "@/pages/Payment";
import { toast } from "@/components/hooks/use-toast";
import { buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  API_URL,
  USER_TOKEN_KEY,
  displayName,
  formatINR,
  getCategory,
  productTone,
} from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { cartOpenState, itemsState, type CartItem } from "@/store/cart";
import { userId } from "@/store/user";

const FreeDeliveryNote = ({ total }: { total: number }) => {
  const threshold = 500;
  const gap = Math.max(0, threshold - total);
  const progress = Math.min(100, Math.round((total / threshold) * 100));

  return (
    <div>
      <div className="flex items-center justify-between gap-3 text-xs">
        <span className="flex items-center gap-1.5 font-medium text-ink">
          {gap > 0 ? (
            <>
              Add {formatINR(gap)} more for free delivery
            </>
          ) : (
            <>
              <Check className="h-3.5 w-3.5 text-cobalt dark:text-acid" />
              Complimentary delivery unlocked
            </>
          )}
        </span>
        <Truck className="h-4 w-4 shrink-0 text-muted-foreground" />
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-subtle">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${progress}%`,
            backgroundColor: gap > 0 ? "#FF5A2A" : "#2743F0",
          }}
        />
      </div>
    </div>
  );
};

function Cart() {
  const [cartItems, setCartItems] = useRecoilState(itemsState);
  const [open, setOpen] = useRecoilState(cartOpenState);
  const setUserId = useSetRecoilState(userId);
  const navigate = useNavigate();
  const token =
    typeof window !== "undefined" ? localStorage.getItem(USER_TOKEN_KEY) : null;

  useEffect(() => {
    if (!token) {
      setCartItems([]);
      return;
    }

    let active = true;

    axios
      .get(`${API_URL}/cart`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        if (!active) return;
        setUserId(res.data.userId);
        setCartItems(res.data.items ?? []);
      })
      .catch((err) => {
        if (!active) return;
        const status = axios.isAxiosError(err) ? err.response?.status : undefined;
        if (status === 404 || status === 401 || status === 403) {
          setCartItems([]);
          return;
        }
        console.error(err);
      });

    return () => {
      active = false;
    };
  }, [setCartItems, setUserId, token]);

  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const total = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const authHeaders = () => ({
    Authorization: `Bearer ${localStorage.getItem(USER_TOKEN_KEY)}`,
  });

  const handleDeleteCartItem = (id: CartItem["id"]) => {
    axios
      .delete(`${API_URL}/cart/delete`, {
        headers: authHeaders(),
        data: { cartItemId: id },
      })
      .then(() => {
        setCartItems((prev) => prev.filter((item) => item.id !== id));
      })
      .catch((err) => {
        console.error(err);
        toast({
          title: "Couldn't remove that item",
          description: "Please try again in a moment.",
          variant: "destructive",
        });
      });
  };

  const handleQuantityChange = (id: CartItem["id"], newQuantity: number) => {
    if (newQuantity <= 0) {
      handleDeleteCartItem(id);
      return;
    }

    axios
      .put(
        `${API_URL}/cart/update`,
        { cartItemId: id, quantity: newQuantity },
        { headers: authHeaders() }
      )
      .then(() => {
        setCartItems((prev) =>
          prev.map((item) =>
            item.id === id ? { ...item, quantity: newQuantity } : item
          )
        );
      })
      .catch((err) => {
        console.error(err);
        toast({
          title: "Couldn't update quantity",
          description: "Please try again in a moment.",
          variant: "destructive",
        });
      });
  };

  const clearCart = async () => {
    try {
      await axios.delete(`${API_URL}/cart/clear`, { headers: authHeaders() });
    } catch (err) {
      console.error("Failed to clear cart", err);
    } finally {
      setCartItems([]);
    }
  };

  const handleOrders = async (amount: number, cartId: string | undefined) => {
    if (!cartId) return;

    try {
      await axios.post(
        `${API_URL}/order`,
        { amount, cartId },
        { headers: authHeaders() }
      );
      await clearCart();
      setOpen(false);
      navigate("/orders");
    } catch (err) {
      console.error("Error creating order:", err);
      toast({
        title: "Couldn't record your order",
        description: "Your payment went through. Please check your order history.",
        variant: "destructive",
      });
    }
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          aria-label={`Open shopping bag, ${itemCount} items`}
          className="relative inline-flex h-11 items-center justify-center gap-2 rounded-full border border-line bg-cream px-3.5 text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-ink sm:px-4"
        >
          <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={2} />
          <span className="hidden text-sm font-semibold sm:inline">Bag</span>
          <span
            className={cn(
              "grid h-5 min-w-[20px] place-items-center rounded-full px-1 font-mono text-[10px] font-medium leading-none",
              itemCount > 0
                ? "bg-tangerine text-[#171512]"
                : "bg-subtle text-muted-foreground"
            )}
          >
            {itemCount}
          </span>
        </button>
      </SheetTrigger>

      <SheetContent
        side="right"
        showClose={false}
        className="w-full gap-0 border-l border-line bg-paper p-0 sm:max-w-[470px]"
      >
        <SheetHeader className="flex-row items-start justify-between gap-4 border-b border-line px-6 py-5 text-left">
          <div>
            <SheetTitle className="font-display text-[2rem] font-normal leading-none tracking-[-0.03em]">
              Your bag{" "}
              <span className="align-super font-mono text-xs text-muted-foreground">
                ({itemCount})
              </span>
            </SheetTitle>
            <SheetDescription className="mt-2 text-sm text-muted-foreground">
              A few good things, ready when you are.
            </SheetDescription>
          </div>
          <SheetClose asChild>
            <button
              type="button"
              aria-label="Close bag"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line bg-cream text-ink transition hover:bg-ink hover:text-paper"
            >
              <X className="h-4 w-4" />
            </button>
          </SheetClose>
        </SheetHeader>

        {cartItems.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 py-12 text-center">
            <div className="relative grid h-24 w-24 place-items-center rounded-full bg-[#DDF45B] text-[#171512]">
              <ShoppingBag className="h-9 w-9" strokeWidth={1.8} />
              <span className="absolute -right-1 -top-1 grid h-8 w-8 place-items-center rounded-full bg-[#FF5A2A] text-[#171512]">
                <Plus className="h-4 w-4" />
              </span>
            </div>
            <h3 className="display mt-6 text-3xl">
              {token ? (
                <>
                  Your bag is <em className="italic">empty.</em>
                </>
              ) : (
                <>
                  Your bag is <em className="italic">waiting.</em>
                </>
              )}
            </h3>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {token
                ? "Fill it with something you'll actually use every day. The collection is a good place to start."
                : "Sign in to see what you've saved, or take a look around the collection first."}
            </p>
            <div className="mt-7 flex flex-col gap-2.5">
              {!token && (
                <SheetClose asChild>
                  <Link
                    to="/login"
                    className={buttonVariants({ size: "lg", className: "w-full" })}
                  >
                    Sign in <ArrowRight className="h-4 w-4" />
                  </Link>
                </SheetClose>
              )}
              <SheetClose asChild>
                <Link
                  to="/products"
                  className={buttonVariants({
                    size: "lg",
                    variant: token ? "default" : "outline",
                    className: "w-full",
                  })}
                >
                  Explore the collection
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </SheetClose>
            </div>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <div
                    className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl p-1.5"
                    style={{ backgroundColor: productTone(item.product.id) }}
                  >
                    <img
                      src={item.product.imageUrl}
                      alt={item.product.name}
                      className="h-full w-full rounded-[0.85rem] object-cover mix-blend-multiply"
                    />
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="eyebrow text-[9.5px] text-muted-foreground">
                          {getCategory(item.product)}
                        </p>
                        <h3 className="mt-1 truncate text-[15px] font-bold leading-tight text-ink">
                          {displayName(item.product.name)}
                        </h3>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {formatINR(item.product.price)} each
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remove ${item.product.name}`}
                        onClick={() => handleDeleteCartItem(item.id)}
                        className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-muted-foreground transition hover:bg-tangerine/15 hover:text-tangerine"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                      <div className="inline-flex items-center rounded-full border border-line bg-cream p-1">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() =>
                            handleQuantityChange(item.id, item.quantity - 1)
                          }
                          className="grid h-7 w-7 place-items-center rounded-full transition hover:bg-subtle"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-8 text-center text-sm font-bold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() =>
                            handleQuantityChange(item.id, item.quantity + 1)
                          }
                          className="grid h-7 w-7 place-items-center rounded-full transition hover:bg-subtle"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <p className="font-display text-xl leading-none tabular-nums">
                        {formatINR(item.product.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4 border-t border-line bg-cream px-6 py-5">
              <FreeDeliveryNote total={total} />

              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-semibold tabular-nums">
                  {formatINR(total)}
                </span>
              </div>

              <div className="flex items-end justify-between border-t border-line pt-4">
                <span className="text-sm font-semibold">Total</span>
                <span className="font-display text-3xl leading-none tabular-nums">
                  {formatINR(total)}
                </span>
              </div>

              <Payment
                amount={total}
                onPaymentSuccess={() =>
                  handleOrders(total, cartItems[0]?.cartId)
                }
              />

              <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-muted-foreground">
                <ShieldCheck className="h-3.5 w-3.5" />
                Secure checkout powered by Razorpay
              </p>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

export default Cart;
