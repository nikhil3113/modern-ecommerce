import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowUpRight, Sparkles } from "lucide-react";

import AdminProductEditor, {
  type ProductDraft,
} from "@/components/AdminProductEditor";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { toast } from "@/components/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ADMIN_TOKEN_KEY,
  API_URL,
  type Product,
  displayName,
} from "@/lib/catalog";

const UpdateProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isAdmin = Boolean(localStorage.getItem(ADMIN_TOKEN_KEY));
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem(ADMIN_TOKEN_KEY)) {
      navigate("/admin", { replace: true });
      return;
    }

    if (!id) {
      setLoading(false);
      setFailed(true);
      return;
    }

    let active = true;
    setLoading(true);
    setFailed(false);

    axios
      .get(`${API_URL}/product/details/${id}`)
      .then((res) => {
        if (!active) return;
        if (res.data?.product) {
          setProduct(res.data.product);
        } else {
          setProduct(null);
          setFailed(true);
        }
      })
      .catch((err) => {
        if (!active) return;
        console.error(err);
        setProduct(null);
        setFailed(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id, navigate]);

  const handleSubmit = async (draft: ProductDraft) => {
    try {
      await axios.put(`${API_URL}/product/update/${id}`, draft);
      toast({
        title: "Changes saved",
        description: `${displayName(draft.name)} has been updated in the collection.`,
        variant: "success",
      });
      navigate("/products");
    } catch (err) {
      const message = axios.isAxiosError(err)
        ? err.response?.data?.message
        : undefined;
      toast({
        title: message ?? "Couldn't save your changes",
        description: "Please check the details and try again.",
        variant: "destructive",
      });
    }
  };

  if (!isAdmin) return null;

  return (
    <div className="min-h-screen bg-paper">
      <Navbar />

      {loading ? (
        <main className="shell py-8 lg:py-12">
          <div className="border-b border-line pb-9">
            <Skeleton className="h-3.5 w-44" />
            <Skeleton className="mt-4 h-16 w-full max-w-xl" />
            <Skeleton className="mt-5 h-5 w-full max-w-lg" />
          </div>
          <div className="mt-9 grid gap-8 lg:grid-cols-12">
            <div className="space-y-5 rounded-[2.25rem] border border-line bg-cream p-6 sm:p-8 lg:col-span-7">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-[52px] w-full rounded-2xl" />
              <Skeleton className="h-[52px] w-full rounded-2xl" />
              <Skeleton className="h-[160px] w-full rounded-2xl" />
              <Skeleton className="h-[52px] w-full rounded-2xl" />
              <Skeleton className="h-[180px] w-full rounded-3xl" />
            </div>
            <div className="lg:col-span-5">
              <Skeleton className="h-4 w-28" />
              <div className="mt-3 rounded-[2rem] border border-line bg-cream p-4">
                <Skeleton className="aspect-[4/3] w-full rounded-[1.5rem]" />
                <div className="mt-4 flex justify-between gap-4">
                  <Skeleton className="h-8 w-1/2" />
                  <Skeleton className="h-7 w-24" />
                </div>
                <Skeleton className="mt-3 h-4 w-full" />
                <Skeleton className="mt-2 h-4 w-3/4" />
              </div>
            </div>
          </div>
        </main>
      ) : failed || !product ? (
        <main className="shell py-16">
          <div className="mx-auto flex max-w-xl flex-col items-center rounded-[2.5rem] border border-dashed border-line bg-cream/70 px-6 py-16 text-center">
            <div className="grid h-20 w-20 place-items-center rounded-full bg-[#FF5A2A] text-[#171512]">
              <Sparkles className="h-8 w-8" strokeWidth={1.8} />
            </div>
            <h1 className="display mt-6 text-4xl leading-none">
              We couldn't find <em className="italic">that object.</em>
            </h1>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
              It may have been removed from the collection, or the link is no
              longer valid.
            </p>
            <Button asChild size="lg" className="mt-7">
              <Link to="/products">
                Back to the collection
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </main>
      ) : (
        <AdminProductEditor
          key={product.id}
          mode="edit"
          initialProduct={product}
          onSubmit={handleSubmit}
        />
      )}

      <Footer />
    </div>
  );
};

export default UpdateProduct;
