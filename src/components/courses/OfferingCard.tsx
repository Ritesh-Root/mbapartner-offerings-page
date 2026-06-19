import { Link } from "@tanstack/react-router";
import { Clock, Monitor } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cartStore } from "@/lib/cart-store";
import { lightboxStore } from "@/lib/lightbox-store";
import { formatPrice, discountPercent } from "@/lib/format";
import type { Offering } from "@/lib/courses-data";

export function OfferingCard({ offering }: { offering: Offering }) {
  const o = offering;
  const off = discountPercent(o.priceCurrent, o.priceOriginal);
  return (
    <article className="flex flex-col gap-3 rounded-xl border bg-card p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold leading-snug">{o.title}</h3>
        {o.badgeLabel && (
          <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
            {o.badgeLabel}
          </span>
        )}
      </div>
      <p className="text-sm text-muted-foreground">{o.summary}</p>
      <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
        <li className="inline-flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5" /> {o.durationLabel}
        </li>
        <li className="inline-flex items-center gap-1.5">
          <Monitor className="h-3.5 w-3.5" /> {o.formatLabel}
        </li>
      </ul>
      <div className="flex items-baseline gap-2">
        <span className="text-lg font-semibold">{formatPrice(o.priceCurrent)}</span>
        {o.priceOriginal != null && o.priceOriginal > o.priceCurrent && (
          <span className="text-sm text-muted-foreground line-through">
            {formatPrice(o.priceOriginal)}
          </span>
        )}
        {off != null && (
          <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-xs font-medium text-emerald-700">
            {off}% off
          </span>
        )}
      </div>
      <div className="mt-auto flex flex-wrap gap-2 pt-1">
        <Button asChild variant="outline" size="sm">
          <Link to="/courses/$slug" params={{ slug: o.slug }}>
            More Info
          </Link>
        </Button>
        <Button
          size="sm"
          onClick={() => {
            cartStore.add(o.slug, "offering");
            lightboxStore.open("L1", { title: o.title, price: o.priceCurrent });
          }}
        >
          Add to Cart
        </Button>
        {o.isComboEligible && (
          <Button
            variant="secondary"
            size="sm"
            onClick={() => lightboxStore.open("L2", { originatingOfferingSlug: o.slug })}
          >
            Choose Combo
          </Button>
        )}
      </div>
    </article>
  );
}
