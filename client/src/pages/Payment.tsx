import { useState } from "react";
import axios from "axios";
import { Loader2, LockKeyhole } from "lucide-react";

import { toast } from "@/components/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { API_URL, formatINR } from "@/lib/catalog";

interface PaymentProps {
  amount: number;
  onPaymentSuccess: () => void | Promise<void>;
}

interface PaymentData {
  amount: number;
  currency: string;
  id: string;
}

interface RazorpayResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

interface RazorpayErrorResponse {
  error?: {
    description?: string;
  };
}

interface RazorpayInstance {
  open: () => void;
  on: (event: string, handler: (response: RazorpayErrorResponse) => void) => void;
}

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => RazorpayInstance;
  }
}

const Payment = ({ amount, onPaymentSuccess }: PaymentProps) => {
  const [processing, setProcessing] = useState(false);

  const initPayment = (data: PaymentData) => {
    if (!window.Razorpay) {
      toast({
        title: "Checkout is still loading",
        description: "Please refresh the page and try again.",
        variant: "destructive",
      });
      return;
    }

    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: data.amount,
      currency: data.currency,
      name: "Modern Mart",
      description: "Order checkout",
      order_id: data.id,
      handler: async (response: RazorpayResponse) => {
        try {
          const verifyUrl = `${API_URL}/payment/verify`;
          const { data: verified } = await axios.post(verifyUrl, response);

          if (verified.message === "Payment Verified") {
            toast({
              title: "Payment successful",
              description: "Your order is confirmed and safely recorded.",
              variant: "success",
            });
            await onPaymentSuccess();
          } else {
            toast({
              title: "Payment could not be verified",
              description: "Please check your order history before trying again.",
              variant: "destructive",
            });
          }
        } catch (error) {
          console.error(error);
          toast({
            title: "Payment verification failed",
            description: "If money was deducted, it will be reversed automatically.",
            variant: "destructive",
          });
        }
      },
      notes: {
        source: "Modern Mart web store",
      },
      theme: {
        color: "#2743F0",
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.on("payment.failed", (response: RazorpayErrorResponse) => {
      console.error(response?.error);
      toast({
        title: "Payment didn't go through",
        description:
          response?.error?.description ?? "No money was deducted. Please try again.",
        variant: "destructive",
      });
    });
    rzp.open();
  };

  const handlePayment = async () => {
    setProcessing(true);
    try {
      const orderUrl = `${API_URL}/payment/order`;
      const { data } = await axios.post(orderUrl, { amount });
      initPayment(data.data);
    } catch (error) {
      console.error(error);
      toast({
        title: "Checkout is unavailable right now",
        description: "We couldn't start the payment. Please try again in a moment.",
        variant: "destructive",
      });
    } finally {
      setProcessing(false);
    }
  };

  return (
    <Button
      type="button"
      size="lg"
      onClick={handlePayment}
      disabled={processing}
      className="h-14 w-full rounded-full text-base"
    >
      {processing ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          Opening secure checkout...
        </>
      ) : (
        <>
          <LockKeyhole className="h-4 w-4" />
          Pay {formatINR(amount)} securely
        </>
      )}
    </Button>
  );
};

export default Payment;
