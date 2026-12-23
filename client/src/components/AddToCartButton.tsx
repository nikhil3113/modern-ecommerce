import { useState } from "react";
import axios from "axios";
import { useSetRecoilState } from "recoil";
import { Loader2, ShoppingBag } from "lucide-react";

import { toast } from "@/components/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { API_URL, USER_TOKEN_KEY } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { cartOpenState, itemsState } from "@/store/cart";

interface AddToCartButtonProps {
  id: string | number | undefined;
  quantity?: number;
  compact?: boolean;
  label?: string;
  className?: string;
}

const AddToCartButton = ({
  id,
  quantity = 1,
  compact = false,
  label = "Add to bag",
  className,
}: AddToCartButtonProps) => {
  const setCartItems = useSetRecoilState(itemsState);
  const setCartOpen = useSetRecoilState(cartOpenState);
  const [loading, setLoading] = useState(false);

  const handleAddToCart = async () => {
    const token = localStorage.getItem(USER_TOKEN_KEY);

    if (!token) {
      toast({
        title: "Sign in to fill your bag",
        description: "Log in and we'll keep your picks saved to your account.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    try {
      await axios.post(
        `${API_URL}/cart/add`,
        { productId: id, quantity },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      try {
        const res = await axios.get(`${API_URL}/cart`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setCartItems(res.data.items ?? []);
      } catch (fetchError) {
        console.error(fetchError);
      }

      toast({
        title: "Added to your bag",
        description: "A good choice. Ready whenever you are.",
        variant: "success",
      });
      setCartOpen(true);
    } catch (err) {
      const status = axios.isAxiosError(err) ? err.response?.status : undefined;
      const message =
        status === 401 || status === 403
          ? "Your session has expired. Sign in again to add this item."
          : "We couldn't add this to your bag. Please try again.";

      toast({
        title: "Something went wrong",
        description: message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  if (compact) {
    return (
      <Button
        type="button"
        size="sm"
        onClick={handleAddToCart}
        disabled={loading}
        className={cn("h-10 rounded-full px-4 text-xs", className)}
      >
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <>
            <ShoppingBag className="h-4 w-4" strokeWidth={2.2} />
            <span>{label}</span>
          </>
        )}
      </Button>
    );
  }

  return (
    <Button
      type="button"
      size="lg"
      onClick={handleAddToCart}
      disabled={loading}
      className={cn("h-14 rounded-full px-7 text-base", className)}
    >
      {loading ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          Adding...
        </>
      ) : (
        <>
          <ShoppingBag className="h-5 w-5" strokeWidth={2.1} />
          <span>{label}</span>
        </>
      )}
    </Button>
  );
};

export default AddToCartButton;
