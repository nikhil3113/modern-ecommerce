import { useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import AdminProductEditor, {
  type ProductDraft,
} from "@/components/AdminProductEditor";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { toast } from "@/components/hooks/use-toast";
import { ADMIN_TOKEN_KEY, API_URL, displayName } from "@/lib/catalog";

const AddProduct = () => {
  const navigate = useNavigate();
  const isAdmin = Boolean(localStorage.getItem(ADMIN_TOKEN_KEY));

  useEffect(() => {
    if (!localStorage.getItem(ADMIN_TOKEN_KEY)) {
      navigate("/admin", { replace: true });
    }
  }, [navigate]);

  const handleSubmit = async (draft: ProductDraft) => {
    try {
      await axios.post(`${API_URL}/product/add`, draft);
      toast({
        title: "Product published",
        description: `${displayName(draft.name)} is now live in the collection.`,
        variant: "success",
      });
      navigate("/products");
    } catch (err) {
      const message = axios.isAxiosError(err)
        ? err.response?.data?.message
        : undefined;
      toast({
        title: message ?? "Couldn't publish this product",
        description: "Please check the details and try again.",
        variant: "destructive",
      });
    }
  };

  if (!isAdmin) return null;

  return (
    <div className="min-h-screen bg-paper">
      <Navbar />
      <AdminProductEditor mode="add" onSubmit={handleSubmit} />
      <Footer />
    </div>
  );
};

export default AddProduct;
