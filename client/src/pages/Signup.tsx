import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { zodFormResolver } from "@/lib/zodFormResolver";
import { ArrowRight, Loader2, Sparkles, UserPlus } from "lucide-react";

import AuthLayout from "@/components/AuthLayout";
import FormFields from "@/components/FormFields";
import { toast } from "@/components/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { API_URL, USER_TOKEN_KEY } from "@/lib/catalog";

const formSchema = z.object({
  username: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Enter a valid email address.",
  }),
  password: z.string().min(6, {
    message: "Password must be at least 6 characters.",
  }),
});

const Signup = () => {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodFormResolver(formSchema),
    defaultValues: {
      username: "",
      email: "",
      password: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setSubmitting(true);
    try {
      const res = await axios.post(`${API_URL}/user/signup`, values);
      localStorage.setItem(USER_TOKEN_KEY, res.data.token);
      toast({
        title: res.data.message ?? "Welcome to Modern Mart",
        description: "Your account is ready. Happy browsing.",
        variant: "success",
      });
      navigate("/");
    } catch (err) {
      const message = axios.isAxiosError(err)
        ? err.response?.data?.message
        : undefined;
      toast({
        title: message ?? "Couldn't create your account",
        description: "Please check your details and try again.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthLayout
      eyebrow="Membership / Create account"
      title={
        <>
          Join the <em className="italic text-cobalt dark:text-acid">club.</em>
        </>
      }
      subtitle="One account for your bag, orders and product notes — it takes less than a minute."
      asideTone="acid"
      asideTag="New member"
      asideIcon={<UserPlus className="h-6 w-6" />}
      asideTitle={
        <>
          Your new favourite{" "}
          <em className="italic text-[#2743F0]">aisle.</em>
        </>
      }
      asideCopy="Create an account to check out faster, keep your bag in sync across visits and add your own field notes to the things you own."
      asideNote="Free to join. Zero spam. Just the good stuff."
      footer={
        <p className="text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-ink underline decoration-cobalt decoration-2 underline-offset-4 transition-colors hover:text-cobalt dark:decoration-acid dark:hover:text-acid"
          >
            Sign in
          </Link>
        </p>
      }
    >
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          <FormFields
            name="username"
            control={form.control}
            label="Your name"
            placeholder="What should we call you?"
            type="text"
          />
          <FormFields
            name="email"
            control={form.control}
            label="Email address"
            placeholder="you@example.com"
            type="email"
          />
          <FormFields
            name="password"
            control={form.control}
            label="Password"
            placeholder="At least 6 characters"
            type="password"
            description="Use 6 or more characters. Your name appears on reviews you write."
          />

          <Button
            type="submit"
            size="lg"
            disabled={submitting}
            className="mt-2 h-14 w-full text-base"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Creating your account...
              </>
            ) : (
              <>
                Create my account
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </Button>

          <p className="flex items-center justify-center gap-2 pt-1 text-xs text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-cobalt dark:text-acid" />
            Free delivery over ₹500 and secure Razorpay checkout included.
          </p>
        </form>
      </Form>
    </AuthLayout>
  );
};

export default Signup;
