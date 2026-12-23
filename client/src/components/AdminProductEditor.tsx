import { useState, type ChangeEvent } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { zodFormResolver } from "@/lib/zodFormResolver";
import {
  ArrowUpRight,
  ImagePlus,
  Loader2,
  Sparkles,
} from "lucide-react";

import FormFields from "@/components/FormFields";
import { toast } from "@/components/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { Label } from "@/components/ui/label";
import {
  type Product,
  cleanDescription,
  displayName,
  formatINR,
  getCategory,
  productTone,
} from "@/lib/catalog";
import { cn } from "@/lib/utils";

const formSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  description: z.string().min(20, {
    message: "Description must be at least 20 characters.",
  }),
  price: z.coerce
    .number()
    .min(1, { message: "Price must be at least ₹1." })
    .max(10000000, { message: "That price looks a little too high." }),
});

type ProductValues = z.infer<typeof formSchema>;

export interface ProductDraft {
  name: string;
  description: string;
  price: number;
  imageUrl: string;
}

interface AdminProductEditorProps {
  mode: "add" | "edit";
  initialProduct?: Product | null;
  onSubmit: (draft: ProductDraft) => Promise<void>;
}

const AdminProductEditor = ({
  mode,
  initialProduct,
  onSubmit,
}: AdminProductEditorProps) => {
  const [imageUrl, setImageUrl] = useState(initialProduct?.imageUrl ?? "");
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const form = useForm<ProductValues>({
    resolver: zodFormResolver(formSchema),
    defaultValues: {
      name: initialProduct?.name ?? "",
      description: initialProduct?.description ?? "",
      price:
        initialProduct?.price ?? ("" as unknown as ProductValues["price"]),
    },
  });

  const name = form.watch("name");
  const description = form.watch("description");
  const price = form.watch("price");

  const previewName = name?.trim() ? displayName(name) : "Your product name";
  const previewPrice = Number(price);
  const previewCategory = name?.trim()
    ? getCategory({ name })
    : "New arrival";
  const previewTone = productTone(name || "new-object");
  const previewDescription = description?.trim()
    ? cleanDescription(description)
    : "A short, honest description will appear here — what it is, why it's good and who it's for.";

  async function handleImageUpload(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", "ml_default");

      const response = await axios.post(
        `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUDINARY_CLOUD}/image/upload`,
        formData
      );
      setImageUrl(response.data.secure_url);
      toast({
        title: "Photo uploaded",
        description: "Looking sharp. Save your changes when you're ready.",
        variant: "success",
      });
    } catch (error) {
      console.error(error);
      toast({
        title: "Photo upload failed",
        description: "Please try a different file or try again in a moment.",
        variant: "destructive",
      });
    } finally {
      setUploading(false);
      input.value = "";
    }
  }

  const handleSubmit = form.handleSubmit(async (values) => {
    if (!imageUrl) {
      toast({
        title: "Add a product photo",
        description: "Upload a clear image before saving this product.",
        variant: "destructive",
      });
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit({
        name: values.name.trim(),
        description: values.description.trim(),
        price: values.price,
        imageUrl,
      });
    } finally {
      setSubmitting(false);
    }
  });

  return (
    <main className="shell py-8 lg:py-12">
      <div className="flex flex-col gap-6 border-b border-line pb-9 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="eyebrow text-cobalt dark:text-acid">
            Admin studio / {mode === "add" ? "New object" : "Edit object"}
          </p>
          <h1 className="display mt-3 text-[clamp(3rem,7vw,5.4rem)] leading-[0.88]">
            {mode === "add" ? (
              <>
                Add a new <em className="italic">object.</em>
              </>
            ) : (
              <>
                Polish this <em className="italic">object.</em>
              </>
            )}
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {mode === "add"
              ? "Give it a clear name, a few honest lines and a photo that does it justice. It will appear in the collection the moment you publish."
              : "Refine the name, description, price or photo. The live preview on the right updates as you type."}
          </p>
        </div>
        <Link
          to="/products"
          className="group inline-flex items-center gap-2 self-start text-sm font-bold text-ink transition-colors hover:text-cobalt dark:hover:text-acid lg:self-auto"
        >
          Back to collection
          <span className="grid h-9 w-9 place-items-center rounded-full border border-line bg-cream transition-all duration-300 group-hover:border-transparent group-hover:bg-ink group-hover:text-paper">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </Link>
      </div>

      <Form {...form}>
        <form onSubmit={handleSubmit} className="mt-9 grid gap-8 lg:grid-cols-12">
          <div className="space-y-7 rounded-[2.25rem] border border-line bg-cream p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex items-center justify-between border-b border-line pb-4">
                <p className="eyebrow text-[10px] text-muted-foreground">
                  01 / The basics
                </p>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  Required
                </span>
              </div>

              <div className="mt-6 space-y-5">
                <FormFields
                  name="name"
                  control={form.control}
                  label="Product name"
                  placeholder="e.g. Marshall Speaker"
                  description="Clear and recognisable. The category tag is detected from this name."
                />
                <FormFields
                  name="description"
                  control={form.control}
                  label="Description"
                  placeholder="What makes this worth owning? Materials, details, the feeling it gives."
                  type="textarea"
                  description="At least 20 characters. Speak like a helpful friend, not a brochure."
                />
                <FormFields
                  name="price"
                  control={form.control}
                  label="Price (₹)"
                  placeholder="5000"
                  type="number"
                  description="Listed in Indian Rupees. Whole numbers work best."
                />
              </div>
            </div>

            <div className="border-t border-line pt-6">
              <p className="eyebrow text-[10px] text-muted-foreground">
                02 / The visual
              </p>

              <div className="mt-4 space-y-2">
                <Label
                  htmlFor="product-image"
                  className="eyebrow block text-[11px] text-muted-foreground"
                >
                  Product photo
                </Label>
                <label
                  htmlFor="product-image"
                  className={cn(
                    "group relative flex min-h-[180px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-[1.5rem] border border-dashed border-line bg-paper text-center transition-all duration-300 hover:border-ink focus-within:ring-4 focus-within:ring-ink/10",
                    imageUrl && "border-solid p-0",
                    uploading && "pointer-events-none"
                  )}
                >
                  {imageUrl ? (
                    <>
                      <img
                        src={imageUrl}
                        alt="Selected product"
                        className="h-56 w-full object-cover"
                      />
                      <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-[#FBF8F0]/90 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#171512] backdrop-blur">
                        <ImagePlus className="h-3.5 w-3.5" />
                        Change photo
                      </span>
                    </>
                  ) : (
                    <div className="flex flex-col items-center px-6 py-10">
                      <span className="grid h-12 w-12 place-items-center rounded-full bg-subtle text-ink transition-colors group-hover:bg-ink group-hover:text-paper">
                        <ImagePlus className="h-5 w-5" />
                      </span>
                      <p className="mt-3.5 text-sm font-bold text-ink">
                        Click to upload a product photo
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        PNG or JPG, hosted on Cloudinary
                      </p>
                    </div>
                  )}

                  {uploading && (
                    <span className="absolute inset-0 grid place-items-center bg-[#14130F]/65 text-[#F4EFE6]">
                      <span className="flex items-center gap-2 text-sm font-semibold">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Uploading photo...
                      </span>
                    </span>
                  )}

                  <input
                    id="product-image"
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={handleImageUpload}
                    disabled={uploading}
                  />
                </label>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Use a bright, clean photo. The preview on the right updates as
                  you work.
                </p>
              </div>
            </div>

            <div className="flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
              <Button asChild variant="ghost" size="lg">
                <Link to="/products">Cancel</Link>
              </Button>
              <Button
                type="submit"
                size="lg"
                disabled={submitting || uploading}
                className="h-[52px] min-w-[200px] px-7"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    {mode === "add" ? "Publish product" : "Save changes"}
                    <ArrowUpRight className="h-4 w-4" />
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Live preview */}
          <aside className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="flex items-center justify-between">
                <p className="eyebrow text-[10px] text-muted-foreground">
                  Live preview
                </p>
                <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-cobalt dark:text-acid">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current" />
                  Updating live
                </span>
              </div>

              <div className="mt-3 rounded-[2rem] border border-line bg-cream p-4">
                <div
                  className="relative overflow-hidden rounded-[1.6rem] p-3"
                  style={{ backgroundColor: previewTone }}
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[1.2rem]">
                    {imageUrl ? (
                      <img
                        src={imageUrl}
                        alt="Product preview"
                        className="h-full w-full object-cover mix-blend-multiply"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center">
                        <div className="flex flex-col items-center text-[#171512]/45">
                          <ImagePlus className="h-8 w-8" />
                          <span className="mt-2 font-mono text-[9px] uppercase tracking-[0.16em]">
                            Photo preview
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-[#FBF8F0]/90 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#171512] backdrop-blur">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#171512]" />
                    {previewCategory}
                  </span>
                </div>

                <div className="px-1 pt-4">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-[1.6rem] leading-[1.05] tracking-[-0.025em] text-ink">
                      {previewName}
                    </h3>
                    <p className="shrink-0 pt-0.5 font-display text-[1.4rem] leading-none text-ink">
                      {previewPrice > 0 ? formatINR(previewPrice) : "₹—"}
                    </p>
                  </div>
                  <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                    {previewDescription}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-line pt-3.5">
                    <span className="text-sm font-semibold text-ink">
                      View details
                    </span>
                    <span className="inline-flex h-9 items-center rounded-full bg-ink px-4 text-xs font-semibold text-paper">
                      Add to bag
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-start gap-3 rounded-2xl border border-line bg-cream/70 p-4 text-xs leading-relaxed text-muted-foreground">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-cobalt dark:text-acid" />
                <p>
                  This is how the card will feel in the collection. Keep names
                  crisp and descriptions human — those details do most of the
                  selling.
                </p>
              </div>
            </div>
          </aside>
        </form>
      </Form>
    </main>
  );
};

export default AdminProductEditor;
