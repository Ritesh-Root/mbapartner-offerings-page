import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Check, ChevronDown, Clock, ImageIcon, Monitor } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/courses/Breadcrumbs";
import { OfferingCard } from "@/components/courses/OfferingCard";
import {
  getCategory,
  getOffering,
  offeringsByCategory,
  type Category,
  type Offering,
} from "@/lib/courses-data";
import { cartStore } from "@/lib/cart-store";
import { lightboxStore } from "@/lib/lightbox-store";
import { formatPrice, discountPercent } from "@/lib/format";

export const Route = createFileRoute("/courses/$slug")({
  loader: ({ params }) => {
    const offering = getOffering(params.slug);
    if (!offering) throw notFound();
    const category = getCategory(offering.categorySlug);
    const related = offeringsByCategory(offering.categorySlug).filter(
      (o) => o.slug !== offering.slug,
    );
    return { offering, category, related };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.offering.title ?? "Offering"} — MBA Partner` },
      {
        name: "description",
        content: loaderData?.offering.summary ?? "An MBA Partner course offering.",
      },
    ],
  }),
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-4 py-16 text-center text-sm text-muted-foreground">
      We couldn't find that offering.
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="mx-auto max-w-3xl px-4 py-16 text-center text-sm text-destructive">
      Something went wrong: {error.message}
    </div>
  ),
  component: OfferingDetail,
});

function OfferingDetail() {
  const {
    offering: o,
    category,
    related,
  } = Route.useLoaderData() as {
    offering: Offering;
    category: Category | undefined;
    related: Offering[];
  };
  const [openModule, setOpenModule] = useState<number | null>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const addToCart = () => {
    cartStore.add(o.slug, "offering");
    lightboxStore.open("L1", { title: o.title, price: o.priceCurrent });
  };

  const off = discountPercent(o.priceCurrent, o.priceOriginal);

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-8">
      {/* D1 */}
      <Breadcrumbs
        items={[
          { label: "Courses", to: "/courses" },
          category
            ? {
                label: category.title,
                to: "/courses/category/$slug",
                params: { slug: category.slug },
              }
            : { label: "Category" },
          { label: o.title },
        ]}
      />

      {/* D2 hero */}
      <section className="grid gap-6 rounded-2xl border bg-card p-6 shadow-sm md:grid-cols-2 md:p-8">
        <div className="space-y-4">
          {o.badgeLabel && (
            <span className="inline-block rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
              {o.badgeLabel}
            </span>
          )}
          <h1 className="text-3xl font-bold tracking-tight">{o.title}</h1>
          <p className="text-muted-foreground">{o.summary}</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground">
            <li className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4" /> {o.durationLabel}
            </li>
            <li className="inline-flex items-center gap-1.5">
              <Monitor className="h-4 w-4" /> {o.formatLabel}
            </li>
          </ul>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold">{formatPrice(o.priceCurrent)}</span>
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
          <div className="flex flex-wrap gap-2 pt-2">
            <Button onClick={addToCart}>Enroll Now</Button>
            <Button variant="secondary" onClick={addToCart}>
              Add to Cart
            </Button>
            {o.isComboEligible && (
              <Button
                variant="outline"
                onClick={() => lightboxStore.open("L2", { originatingOfferingSlug: o.slug })}
              >
                Choose Combo
              </Button>
            )}
            <Button
              variant="ghost"
              onClick={() => lightboxStore.open("L5", { prefilledOffering: o.title })}
            >
              Enquire
            </Button>
          </div>
        </div>
        <div className="flex min-h-44 flex-col items-center justify-center gap-2 rounded-xl bg-muted/40 p-10 text-sm text-muted-foreground">
          <ImageIcon className="h-8 w-8 opacity-60" />
          <span>{o.heroImageSlot}</span>
        </div>
      </section>

      {/* D3 overview */}
      {o.longDescription && (
        <section className="space-y-2">
          <h2 className="text-xl font-semibold">Overview</h2>
          <p className="text-muted-foreground">{o.longDescription}</p>
        </section>
      )}

      {/* D4 what you get */}
      {o.whatYouGet.length > 0 && (
        <section className="space-y-2">
          <h2 className="text-xl font-semibold">What You Get</h2>
          <ul className="grid gap-2 sm:grid-cols-2">
            {o.whatYouGet.map((w, i) => (
              <li key={i} className="flex items-start gap-2 rounded-lg border bg-card p-3 text-sm">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{w}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* D5 who it's for */}
      {o.whoIsItFor && (
        <section className="space-y-2">
          <h2 className="text-xl font-semibold">Who It's For</h2>
          <p className="text-muted-foreground">{o.whoIsItFor}</p>
        </section>
      )}

      {/* D6 syllabus */}
      {o.syllabus.length > 0 && (
        <section className="space-y-2">
          <h2 className="text-xl font-semibold">Syllabus</h2>
          <ul className="space-y-2">
            {o.syllabus.map((m, i) => {
              const isOpen = openModule === i;
              return (
                <li key={i} className="overflow-hidden rounded-lg border bg-card">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-3 p-4 text-left transition-colors hover:bg-accent/50"
                    onClick={() => setOpenModule(isOpen ? null : i)}
                    aria-expanded={isOpen}
                  >
                    <span className="font-medium">{m.moduleTitle}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  {isOpen && (
                    <ul className="space-y-1 border-t p-4 text-sm text-muted-foreground">
                      {m.items.map((it, j) => (
                        <li key={j}>· {it}</li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {/* D7 outcomes */}
      {o.outcomes.length > 0 && (
        <section className="space-y-2">
          <h2 className="text-xl font-semibold">Outcomes</h2>
          <ul className="grid gap-2 sm:grid-cols-2">
            {o.outcomes.map((x, i) => (
              <li key={i} className="flex items-start gap-2 rounded-lg border bg-card p-3 text-sm">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{x}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* D8 gallery */}
      {o.gallerySlots.length > 0 && (
        <section className="space-y-2">
          <h2 className="text-xl font-semibold">Gallery</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {o.gallerySlots.map((g, i) => (
              <div
                key={i}
                className="flex aspect-video flex-col items-center justify-center gap-1.5 rounded-lg bg-muted/40 text-xs text-muted-foreground"
              >
                <ImageIcon className="h-6 w-6 opacity-60" />
                {g}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* D9 FAQ */}
      {o.faqs.length > 0 && (
        <section className="space-y-2">
          <h2 className="text-xl font-semibold">FAQ</h2>
          <ul className="space-y-2">
            {o.faqs.map((f, i) => {
              const isOpen = openFaq === i;
              return (
                <li key={i} className="overflow-hidden rounded-lg border bg-card">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-3 p-4 text-left font-medium transition-colors hover:bg-accent/50"
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    aria-expanded={isOpen}
                  >
                    <span>{f.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t p-4 text-sm text-muted-foreground">{f.answer}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {/* D10 related */}
      {related.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">Related Offerings</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <OfferingCard key={r.slug} offering={r} />
            ))}
          </div>
        </section>
      )}

      {/* D11 sticky enroll bar — floats above content, tucks above the footer */}
      <div className="sticky bottom-4 z-40">
        <div className="flex items-center justify-between gap-3 rounded-xl border bg-background/95 px-4 py-3 shadow-lg backdrop-blur">
          <div className="min-w-0 truncate text-sm">
            <span className="font-medium">{o.title}</span>
            <span className="ml-2 font-semibold">{formatPrice(o.priceCurrent)}</span>
          </div>
          <div className="flex shrink-0 gap-2">
            <Button variant="outline" size="sm" onClick={addToCart}>
              Add to Cart
            </Button>
            <Button size="sm" onClick={addToCart}>
              Enroll Now
            </Button>
          </div>
        </div>
      </div>

      {/* keep Link import used */}
      <noscript>
        <Link to="/courses">Courses</Link>
      </noscript>
    </div>
  );
}
