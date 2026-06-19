import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { cartStore, useCart } from "@/lib/cart-store";
import { lightboxStore } from "@/lib/lightbox-store";
import { formatPrice } from "@/lib/format";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Cart — MBA Partner" },
      { name: "description", content: "Review your selected courses and combos." },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { items, subtotal, itemCount } = useCart();

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <header className="space-y-1">
        <h1 className="text-3xl font-bold tracking-tight">Your Cart</h1>
        <p className="text-muted-foreground">
          {itemCount} item{itemCount === 1 ? "" : "s"}
        </p>
      </header>

      {items.length === 0 ? (
        <div className="rounded-xl border bg-muted/20 p-10 text-center">
          <p className="text-sm text-muted-foreground">Your cart is empty.</p>
          <Button asChild className="mt-4">
            <Link to="/courses">Browse Courses</Link>
          </Button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-3">
          <ul className="space-y-3 md:col-span-2">
            {items.map((i) => (
              <li
                key={`${i.type}:${i.slug}`}
                className="flex items-center justify-between gap-3 rounded-xl border bg-card p-4"
              >
                <div className="min-w-0">
                  <div className="truncate font-medium">{i.title}</div>
                  <div className="text-xs capitalize text-muted-foreground">
                    {i.type} · {formatPrice(i.priceCurrent)}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    aria-label="Decrease quantity"
                    onClick={() => cartStore.setQty(i.slug, i.type, i.qty - 1)}
                  >
                    −
                  </Button>
                  <span className="w-6 text-center text-sm">{i.qty}</span>
                  <Button
                    size="sm"
                    variant="outline"
                    aria-label="Increase quantity"
                    onClick={() => cartStore.setQty(i.slug, i.type, i.qty + 1)}
                  >
                    +
                  </Button>
                  <span className="ml-3 w-24 text-right text-sm font-medium">
                    {formatPrice(i.qty * i.priceCurrent)}
                  </span>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => cartStore.remove(i.slug, i.type)}
                  >
                    Remove
                  </Button>
                </div>
              </li>
            ))}
          </ul>
          <aside className="h-fit space-y-3 rounded-xl border bg-card p-5">
            <h2 className="font-semibold">Order Summary</h2>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between border-t pt-3 text-base font-semibold">
              <span>Total</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <Button className="w-full" onClick={() => lightboxStore.open("CHECKOUT")}>
              Proceed to Checkout
            </Button>
            <Button variant="outline" className="w-full" asChild>
              <Link to="/courses">Continue Browsing</Link>
            </Button>
          </aside>
        </div>
      )}
    </div>
  );
}
