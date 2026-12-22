import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ShoppingCart, Minus, Plus, Trash2, ArrowRight } from "lucide-react";
import { useCartStore } from "@/stores/cartStore";
import { useLanguage } from "@/contexts/LanguageContext";
import { formatPrice } from "@/lib/catalog/types";
import { getOptimizedImageUrl } from "@/lib/images";

export const CartDrawer = () => {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const { items, updateQuantity, removeItem, getTotalItems, getSubtotal } = useCartStore();
  const totalItems = getTotalItems();
  const subtotal = getSubtotal();

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="relative h-11 w-11 rounded-full text-white/85 hover:text-white hover:bg-white/10" aria-label={totalItems > 0 ? `Koszyk, produktów: ${totalItems}` : "Koszyk"}>
          <ShoppingCart className="h-5 w-5" />
          {totalItems > 0 && (
            <Badge className="absolute top-0.5 right-0.5 h-5 min-w-5 rounded-full p-0 px-1 flex items-center justify-center text-[0.7rem] font-semibold bg-white text-gold hover:bg-white shadow-soft">
              {totalItems}
            </Badge>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-lg flex flex-col h-full">
        <SheetHeader className="flex-shrink-0">
          <SheetTitle>{t('cart.title')}</SheetTitle>
          <SheetDescription>
            {totalItems === 0 ? t('cart.empty') : `${totalItems} ${totalItems === 1 ? 'produkt' : 'produktów'}`}
          </SheetDescription>
        </SheetHeader>
        <div className="flex flex-col flex-1 pt-6 min-h-0">
          {items.length === 0 ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <ShoppingCart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">{t('cart.empty')}</p>
              </div>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto pr-2 min-h-0">
                <div className="space-y-4">
                  {items.map((item) => (
                    <div key={item.handle} className="flex gap-4 p-2 border-b border-border">
                      <div className="w-16 h-16 bg-cream rounded-sm overflow-hidden flex-shrink-0">
                        {item.imageUrl && (
                          <img
                            src={getOptimizedImageUrl(item.imageUrl, 160)}
                            alt={item.title}
                            className="w-full h-full object-cover"
                          />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm line-clamp-2">{item.title}</h4>
                        <p className="font-semibold text-sm mt-1">{formatPrice(item.price)}</p>
                      </div>
                      <div className="flex flex-col items-end gap-2 flex-shrink-0">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6"
                          onClick={() => removeItem(item.handle)}
                          aria-label={`Usuń ${item.title} z koszyka`}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                        <div className="flex items-center gap-1">
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-6 w-6"
                            onClick={() => updateQuantity(item.handle, item.quantity - 1)}
                            aria-label={`Zmniejsz ilość: ${item.title}`}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-8 text-center text-sm">{item.quantity}</span>
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-6 w-6"
                            onClick={() => updateQuantity(item.handle, item.quantity + 1)}
                            aria-label={`Zwiększ ilość: ${item.title}`}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex-shrink-0 space-y-4 pt-4 border-t bg-background">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold">{t('cart.subtotal')}</span>
                  <span className="text-xl font-bold">{formatPrice(subtotal)}</span>
                </div>
                <Button variant="luxury" className="w-full" size="lg" asChild onClick={() => setIsOpen(false)}>
                  <Link to="/pages/checkout">
                    {t('cart.checkout')}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
                <Button variant="luxury-outline" className="w-full" asChild onClick={() => setIsOpen(false)}>
                  <Link to="/pages/cart">{t('cart.title')}</Link>
                </Button>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};
