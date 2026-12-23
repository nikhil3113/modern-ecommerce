import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { zodFormResolver } from "@/lib/zodFormResolver";
import { ArrowRight, Loader2, LockKeyhole } from "lucide-react";

import AuthLayout from "@/components/AuthLayout";
import FormFields from "@/components/FormFields";
import { toast } from "@/components/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { ADMIN_TOKEN_KEY, API_URL } from "@/lib/catalog";

const formSchema = z.object({
  email: z.string().email({
    message: "Enter a valid email address.",
  }),
  password: z.string().min(6, {
    message: "Password must be at least 6 characters.",
  }),
});

const AdminLogin = () => {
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
      const res = await axios.post(`${API_URL}/admin/login`, values);
      localStorage.setItem(ADMIN_TOKEN_KEY, `${res.data.token}`);
      toast({
        title: "Admin access granted",
        description: "You can now add and edit products from the collection.",
        variant: "success",
      });
      navigate("/products");
    } catch (err) {
      const message = axios.isAxiosError(err)
        ? err.response?.data?.message
        : undefined;
      toast({
        title: message ?? "Admin sign-in failed",
        description: "Please check your admin credentials and try again.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthLayout
      eyebrow="Staff access / Admin studio"
      title={
        <>
          Admin <em className="italic text-cobalt dark:text-acid">access.</em>
        </>
      }
      subtitle="Sign in with your admin credentials to add new objects and keep the collection fresh."
      asideTone="ink"
      asideTag="Admin studio"
      asideIcon={<LockKeyhole className="h-6 w-6" />}
      asideTitle={
        <>
          Behind the{" "}
          <em className="italic text-[#FF5A2A]">counter.</em>
        </>
      }
      asideCopy="Publish new products, refine descriptions and keep the Modern Mart edit sharp. Everything you add lands straight in the storefront."
      asideNote="Store staff only. Actions in the studio are tied to this admin session."
      footer={
        <p className="text-sm text-muted-foreground">
          Shopping instead?{" "}
          <Link
            to="/login"
            className="font-semibold text-ink underline decoration-cobalt decoration-2 underline-offset-4 transition-colors hover:text-cobalt dark:decoration-acid dark:hover:text-acid"
          >
            Sign in as a shopper
          </Link>
        </p>
      }
    >
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          <FormFields
            name="email"
            control={form.control}
            label="Admin email"
            placeholder="admin@modernmart.shop"
            type="email"
          />
          <FormFields
            name="password"
            control={form.control}
            label="Password"
            placeholder="Enter your password"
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
                Checking credentials...
              </>
            ) : (
              <>
                Enter the studio
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </Button>
        </form>
      </Form>
    </AuthLayout>
  );
};

export default AdminLogin;
