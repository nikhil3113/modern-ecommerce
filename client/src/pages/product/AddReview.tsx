import { useState } from "react";
import axios from "axios";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { zodFormResolver } from "@/lib/zodFormResolver";
import { ArrowLeft, ArrowRight, Loader2, LockKeyhole, PenLine } from "lucide-react";

import AuthLayout from "@/components/AuthLayout";
import FormFields from "@/components/FormFields";
import { toast } from "@/components/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { API_URL, USER_TOKEN_KEY } from "@/lib/catalog";

const formSchema = z.object({
  headline: z
    .string()
    .min(5, {
      message: "Headline must be at least 5 characters.",
    })
    .max(70, {
      message: "Headline must be 70 characters or fewer.",
    }),
  content: z
    .string()
    .min(10, {
      message: "Review must be at least 10 characters.",
    })
    .max(400, {
      message: "Review must be 400 characters or fewer.",
    }),
});

const AddReview = () => {
  const navigate = useNavigate();
  const { productId } = useParams();
  const token = localStorage.getItem(USER_TOKEN_KEY);
  const [submitting, setSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodFormResolver(formSchema),
    defaultValues: {
      headline: "",
      content: "",
    },
  });

  const contentLength = form.watch("content").length;
  const backToProduct = productId ? `/product/details/${productId}` : "/products";

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setSubmitting(true);
    try {
      await axios.post(`${API_URL}/comment/${productId}`, values, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast({
        title: "Review published",
        description: "Thanks for adding a field note for the next shopper.",
        variant: "success",
      });
      navigate(backToProduct);
    } catch (err) {
      const message = axios.isAxiosError(err)
        ? err.response?.data?.message
        : undefined;
      toast({
        title: message ?? "Couldn't publish your review",
        description: "Please try again in a moment.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  }

  if (!token) {
    return (
      <AuthLayout
        eyebrow="Field notes / Write a review"
        title={
          <>
            Sign in to <em className="italic text-cobalt dark:text-acid">review.</em>
          </>
        }
        subtitle="Reviews are tied to real accounts so every note stays honest and useful. It only takes a moment to sign in."
        asideTone="ink"
        asideTag="Field notes"
        asideIcon={<PenLine className="h-6 w-6" />}
        asideTitle={
          <>
            Good notes help{" "}
            <em className="italic text-[#FF5A2A]">everyone.</em>
          </>
        }
        asideCopy="Share what stood out — the build, the sound, the fit, the little details you only notice after living with something."
        asideNote="Every review comes from a signed-in Modern Mart member."
        footer={
          <Link
            to={backToProduct}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline decoration-cobalt decoration-2 underline-offset-4 transition-colors hover:text-cobalt dark:decoration-acid dark:hover:text-acid"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to the product
          </Link>
        }
      >
        <div className="rounded-[1.75rem] border border-line bg-paper p-6">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-[#DDF45B] text-[#171512]">
            <LockKeyhole className="h-5 w-5" />
          </span>
          <h2 className="display mt-4 text-3xl leading-none">
            Members only, <em className="italic">for good reason.</em>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Sign in to your Modern Mart account, then come back to share your
            experience with this product.
          </p>
          <Button asChild size="lg" className="mt-6 h-14 w-full text-base">
            <Link to="/login">
              Sign in to continue
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      eyebrow="Field notes / Write a review"
      title={
        <>
          Tell it like <em className="italic text-cobalt dark:text-acid">it is.</em>
        </>
      }
      subtitle="A clear headline and a few honest lines are all it takes to help the next shopper decide."
      asideTone="ink"
      asideTag="Field notes"
      asideIcon={<PenLine className="h-6 w-6" />}
      asideTitle={
        <>
          Good notes help{" "}
          <em className="italic text-[#FF5A2A]">everyone.</em>
        </>
      }
      asideCopy="Share what stood out — the build, the sound, the fit, the little details you only notice after living with something."
      asideNote="Your review is public and shown alongside your display name."
      footer={
        <Link
          to={backToProduct}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline decoration-cobalt decoration-2 underline-offset-4 transition-colors hover:text-cobalt dark:decoration-acid dark:hover:text-acid"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to the product
        </Link>
      }
    >
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          <FormFields
            name="headline"
            control={form.control}
            label="Headline"
            placeholder="Sum it up in a few words"
            description="5 to 70 characters — think of it as your one-line verdict."
          />
          <div>
            <FormFields
              name="content"
              control={form.control}
              label="Your review"
              placeholder="What did you love? What should someone know before buying?"
              type="textarea"
            />
            <p className="mt-1.5 text-right font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
              {contentLength} / 400 characters
            </p>
          </div>

          <Button
            type="submit"
            size="lg"
            disabled={submitting}
            className="mt-1 h-14 w-full text-base"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Publishing your note...
              </>
            ) : (
              <>
                Publish review
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </Button>
        </form>
      </Form>
    </AuthLayout>
  );
};

export default AddReview;
