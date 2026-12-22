import { FREE_SHIPPING_THRESHOLD } from "@/stores/cartStore";
import { formatPrice } from "@/lib/catalog/types";

/** "X zł to free delivery" line with a thin bar; turns into a confirmation once reached. */
export const FreeShippingProgress = ({ subtotal }: { subtotal: number }) => {
  const missing = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const pct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  return (
    <div>
      <p className="text-[0.95rem]" aria-live="polite">
        {missing > 0 ? (
          <>
            Brakuje <strong className="font-semibold">{formatPrice(missing)}</strong> do darmowej dostawy
          </>
        ) : (
          <strong className="font-semibold">Masz darmową dostawę</strong>
        )}
      </p>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted" aria-hidden>
        <div className="h-full rounded-full bg-honey transition-[width] duration-500" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
};
