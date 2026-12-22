import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ShoppingBag, Minus, Plus, X, ArrowRight } from "lucide-react";
import { useCartStore } from "@/stores/cartStore";
import { formatPrice } from "@/lib/catalog/types";
import { getOptimizedImageUrl } from "@/lib/images";
import { FreeShippingProgress } from "@/components/FreeShippingProgress";

function itemsLabel(n: number) {
  if (n === 1) return "1 produkt";
  const lastTwo = n % 100;
  const last = n % 10;
  return last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14) ? `${n} produkty` : `${n} produktów`;
}

const qtyButton =
  "flex h-11 w-11 items-center justify-center rounded-[4px] text-foreground transition-colors hover:bg-muted disabled:opacity-40";

export const CartDrawer = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { items, updateQuantity, removeItem, getTotalItems, getSubtotal } = useCartStore();
  const totalItems = getTotalItems();
  const subtotal = getSubtotal();
  const onlyCandles = items.length > 0 && items.every((i) => i.type === "Świece");
  const close = () => setIsOpen(false);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          className="relative flex h-11 w-11 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted"
          aria-label={totalItems > 0 ? `Koszyk: ${itemsLabel(totalItems)}` : "Koszyk"}
        >
          <ShoppingBag className="h-[1.35rem] w-[1.35rem]" />
          {totalItems > 0 && (
            <span className="absolute right-0.5 top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-honey px-1 text-[0.7rem] font-semibold text-foreground">
              {totalItems}
            </span>
          )}
        </button>
      </SheetTrigger>

      <SheetContent className="flex h-full w-full flex-col bg-background sm:max-w-md">
        <SheetHeader className="flex-shrink-0 text-left">
          <SheetTitle className="font-serif text-3xl font-normal">Koszyk</SheetTitle>
          <SheetDescription>{totalItems === 0 ? "Twój koszyk jest pusty" : itemsLabel(totalItems)}</SheetDescription>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-6 text-center">
            <p className="max-w-xs text-muted-foreground">Zajrzyj do sklepu. Każda świeca i podstawka powstaje u mnie ręcznie.</p>
            <Button variant="luxury" size="lg" asChild onClick={close}>
              <Link to="/pages/collections">Przejdź do sklepu</Link>
            </Button>
          </div>
        ) : (
          <>
            <div className="mt-4 flex-shrink-0 border-y border-border py-4">
              <FreeShippingProgress subtotal={subtotal} />
            </div>

            <ul className="min-h-0 flex-1 divide-y divide-border overflow-y-auto">
              {items.map((item) => (
                <li key={item.handle} className="flex gap-4 py-4">
                  <Link
                    to={`/pages/collections/${item.handle}`}
                    onClick={close}
                    className="h-24 w-20 flex-shrink-0 overflow-hidden rounded-[3px] bg-mineral/60"
                  >
                    {item.imageUrl && (
                      <img src={getOptimizedImageUrl(item.imageUrl, 200)} alt="" className="h-full w-full object-cover" />
                    )}
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <Link to={`/pages/collections/${item.handle}`} onClick={close} className="font-serif text-lg leading-snug hover:text-gold">
                        {item.title}
                      </Link>
                      <button
                        type="button"
                        className="-mr-2 -mt-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:text-foreground"
                        onClick={() => removeItem(item.handle)}
                        aria-label={`Usuń ${item.title} z koszyka`}
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-auto flex items-center justify-between gap-2">
                      <div className="flex items-center rounded-[4px] border border-border bg-card">
                        <button type="button" className={qtyButton} onClick={() => updateQuantity(item.handle, item.quantity - 1)} aria-label={`Zmniejsz ilość: ${item.title}`}>
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-6 text-center text-[0.95rem]" aria-live="polite">
                          {item.quantity}
                        </span>
                        <button type="button" className={qtyButton} onClick={() => updateQuantity(item.handle, item.quantity + 1)} aria-label={`Zwiększ ilość: ${item.title}`}>
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                      <span className="font-medium">{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            {onlyCandles && (
              <Link
                to="/pages/collections?c=trays"
                onClick={close}
                className="mb-2 flex min-h-12 flex-shrink-0 items-center justify-between rounded-[4px] bg-card px-4 text-[0.95rem] hover:bg-muted"
              >
                Dobierz gipsową podstawkę pod świecę <ArrowRight className="h-4 w-4" />
              </Link>
            )}

            <div className="flex-shrink-0 space-y-3 border-t border-border pt-4">
              <div className="flex items-baseline justify-between">
                <span className="text-[0.95rem] text-muted-foreground">Suma produktów</span>
                <span className="text-xl font-medium">{formatPrice(subtotal)}</span>
              </div>
              <p className="text-sm text-muted-foreground">Dostawę i płatność (BLIK lub przelew) wybierzesz w kolejnym kroku.</p>
              <Button variant="luxury" className="w-full" size="lg" asChild onClick={close}>
                <Link to="/pages/checkout">
                  Przejdź do kasy <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button variant="luxury-outline" className="w-full" size="lg" asChild onClick={close}>
                <Link to="/pages/cart">Zobacz koszyk</Link>
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
};
