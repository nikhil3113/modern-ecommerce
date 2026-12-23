import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { zodFormResolver } from "@/lib/zodFormResolver";
import { ArrowRight, Loader2, LockKeyhole, LogIn } from "lucide-react";

import AuthLayout from "@/components/AuthLayout";
import FormFields from "@/components/FormFields";
import { toast } from "@/components/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { API_URL, USER_TOKEN_KEY } from "@/lib/catalog";

const formSchema = z.object({
  email: z.string().email({
    message: "Enter a valid email address.",
  }),
  password: z.string().min(6, {
    message: "Password must be at least 6 characters.",
  }),
});

const Login = () => {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodFormResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setSubmitting(true);
    try {
      const res = await axios.post(`${API_URL}/user/login`, values);
      localStorage.setItem(USER_TOKEN_KEY, `${res.data.token}`);
      toast({
        title: "Welcome back",
        description: "You're signed in and right where you left off.",
        variant: "success",
      });
      navigate("/");
    } catch (err) {
      const message = axios.isAxiosError(err)
        ? err.response?.data?.message
        : undefined;
      toast({
        title: message ?? "Unable to sign in",
        description: "Please check your email and password, then try again.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthLayout
      eyebrow="Members / Sign in"
      title={
        <>
          Welcome <em className="italic text-cobalt dark:text-acid">back.</em>
        </>
      }
      subtitle="Sign in to pick up where you left off — your bag, orders and product notes all live in one place."
      asideTone="cobalt"
      asideTag="Member access"
      asideIcon={<LogIn className="h-6 w-6" />}
      asideTitle={
        <>
          Good things,
          <br />
          <em className="italic text-[#DDF45B]">thoughtfully chosen.</em>
        </>
      }
      asideCopy="Sign in to keep your bag in sync, check out in seconds with secure Razorpay payments and keep every order in one tidy archive."
      asideNote="Free delivery on orders over ₹500, every day of the week."
      footer={
        <p className="text-sm text-muted-foreground">
          New to Modern Mart?{" "}
          <Link
            to="/signup"
            className="font-semibold text-ink underline decoration-cobalt decoration-2 underline-offset-4 transition-colors hover:text-cobalt dark:decoration-acid dark:hover:text-acid"
          >
            Create an account
          </Link>
        </p>
      }
    >
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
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
                Signing in...
              </>
            ) : (
              <>
                Sign in
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </Button>

          <p className="flex items-center justify-center gap-2 pt-1 text-xs text-muted-foreground">
            <LockKeyhole className="h-3.5 w-3.5" />
            Your details stay private with Modern Mart.
          </p>
        </form>
      </Form>
    </AuthLayout>
  );
};

export default Login;
