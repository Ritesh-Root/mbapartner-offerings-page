import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/courses/Breadcrumbs";
import { COMBOS, getOffering } from "@/lib/courses-data";
import { cartStore } from "@/lib/cart-store";
import { lightboxStore } from "@/lib/lightbox-store";
import { formatPrice, discountPercent } from "@/lib/format";

export const Route = createFileRoute("/courses/combos")({
  head: () => ({
    meta: [
      { title: "Combos — MBA Partner" },
      {
        name: "description",
        content:
          "Bundle MBA Partner offerings and save — curated combos for placements, projects and case competitions.",
      },
    ],
  }),
  component: CombosPage,
});

function CombosPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      <Breadcrumbs items={[{ label: "Courses", to: "/courses" }, { label: "Combos" }]} />
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Combos</h1>
        <p className="text-muted-foreground">
          Bundle complementary offerings and save — each combo is built around a clear goal.
        </p>
      </header>

      {COMBOS.length === 0 ? (
        <div className="rounded-xl border bg-muted/20 p-8 text-center text-sm text-muted-foreground">
          Combos are coming soon.
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {COMBOS.map((c) => {
            const off = discountPercent(c.priceCurrent, c.priceOriginal);
            return (
              <article
                key={c.slug}
                className="flex flex-col gap-3 rounded-xl border bg-card p-5 shadow-sm transition-shadow hover:shadow-md"
              >
                <h3 className="font-semibold">{c.title}</h3>
                <p className="text-sm text-muted-foreground">{c.summary}</p>
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="text-lg font-semibold">{formatPrice(c.priceCurrent)}</span>
                  {c.priceOriginal != null && c.priceOriginal > c.priceCurrent && (
                    <span className="text-sm text-muted-foreground line-through">
                      {formatPrice(c.priceOriginal)}
                    </span>
                  )}
                  {off != null && (
                    <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-xs font-medium text-emerald-700">
                      {off}% off
                    </span>
                  )}
                </div>
                <p className="text-xs text-emerald-700">{c.savingsLabel}</p>
                <div>
                  <p className="text-xs font-medium">Includes:</p>
                  <ul className="mt-1 space-y-0.5 text-xs text-muted-foreground">
                    {c.includedOfferingSlugs.map((s) => {
                      const o = getOffering(s);
                      if (!o) return <li key={s}>Offering unavailable</li>;
                      return (
                        <li key={s}>
                          <Link
                            to="/courses/$slug"
                            params={{ slug: o.slug }}
                            className="hover:text-foreground hover:underline"
                          >
                            {o.title}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
                <div className="mt-auto flex flex-wrap gap-2 pt-1">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => lightboxStore.open("L2", { preselectedComboSlug: c.slug })}
                  >
                    Choose Combo
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => {
                      cartStore.add(c.slug, "combo");
                      lightboxStore.open("L1", { title: c.title, price: c.priceCurrent });
                    }}
                  >
                    Add Combo to Cart
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
