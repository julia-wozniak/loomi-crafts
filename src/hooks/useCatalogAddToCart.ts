import { toast } from "sonner";
import { useCartStore } from "@/stores/cartStore";
import type { CatalogProduct } from "@/lib/catalog/types";

/** Adds a catalog product to the local cart. */
export function useCatalogAddToCart() {
  const addItem = useCartStore((s) => s.addItem);

  const add = (product: CatalogProduct, quantity = 1) => {
    addItem(product, quantity);
    toast.success("Dodano do koszyka", { description: product.title_pl });
  };

  return { add, pendingHandle: null as string | null };
}
