import { Link } from "@tanstack/react-router";
import { GraduationCap, ShoppingCart } from "lucide-react";
import { useCart } from "@/lib/cart-store";
import { lightboxStore } from "@/lib/lightbox-store";

export function SiteHeader() {
  const { itemCount } = useCart();
  return (
    <header className="sticky top-0 z-30 border-b bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link to="/courses" className="inline-flex items-center gap-2 font-semibold tracking-tight">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <GraduationCap className="h-5 w-5" />
          </span>
          MBA Partner
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link to="/courses" className="hover:underline">
            Courses
          </Link>
          <Link to="/courses/combos" className="hover:underline">
            Combos
          </Link>
          <button
            type="button"
            onClick={() => lightboxStore.open("L5")}
            className="hover:underline"
          >
            Talk to us
          </button>
          <button
            type="button"
            aria-label="Open cart"
            onClick={() => lightboxStore.open("L4")}
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors hover:bg-accent"
          >
            <ShoppingCart className="h-4 w-4" />
            {itemCount > 0 && (
              <span
                data-testid="cart-badge"
                className="absolute -right-1 -top-1 min-w-5 rounded-full bg-primary px-1 text-center text-xs font-medium leading-5 text-primary-foreground"
              >
                {itemCount}
              </span>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}
