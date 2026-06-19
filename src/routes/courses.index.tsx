import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { BookOpen, GraduationCap, Rocket, Target, Trophy, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { OfferingCard } from "@/components/courses/OfferingCard";
import { CATEGORIES, COMBOS, OFFERINGS, offeringCountByCategory } from "@/lib/courses-data";
import { cartStore } from "@/lib/cart-store";
import { lightboxStore } from "@/lib/lightbox-store";
import { formatPrice } from "@/lib/format";

export const Route = createFileRoute("/courses/")({
  head: () => ({
    meta: [
      { title: "Courses — MBA Partner" },
      {
        name: "description",
        content:
          "Explore MBA Partner's offerings — placement prep, live projects, case competitions and more — and find the right program for you.",
      },
    ],
  }),
  component: CoursesLanding,
});

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  target: Target,
  rocket: Rocket,
  trophy: Trophy,
  graduation: GraduationCap,
};

function CoursesLanding() {
  const [category, setCategory] = useState<string>("all");
  const [sort, setSort] = useState<"display" | "priceAsc" | "priceDesc">("display");

  const filtered = useMemo(() => {
    const list =
      category === "all" ? OFFERINGS : OFFERINGS.filter((o) => o.categorySlug === category);
    const sorted = [...list];
    if (sort === "priceAsc") sorted.sort((a, b) => a.priceCurrent - b.priceCurrent);
    else if (sort === "priceDesc") sorted.sort((a, b) => b.priceCurrent - a.priceCurrent);
    else sorted.sort((a, b) => a.displayOrder - b.displayOrder);
    return sorted;
  }, [category, sort]);

  return (
    <div className="mx-auto max-w-6xl space-y-14 px-4 py-8">
      {/* Hero */}
      <section className="rounded-2xl border bg-gradient-to-br from-primary/10 via-background to-background p-8 sm:p-12">
        <h1 className="max-w-2xl text-balance text-3xl font-bold tracking-tight sm:text-4xl">
          Courses built to get MBA students hired and competition-ready
        </h1>
        <p className="mt-3 max-w-xl text-pretty text-muted-foreground">
          From placement preparation to live industry projects and case-competition coaching — pick
          a program, or save more with a combo.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild>
            <a href="#offerings">Browse offerings</a>
          </Button>
          <Button asChild variant="outline">
            <Link to="/courses/combos">Explore combos</Link>
          </Button>
        </div>
      </section>

      {/* Categories */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Browse by category</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.length === 0 && <EmptyState label="Categories are coming soon." />}
          {CATEGORIES.map((c) => {
            const Icon = CATEGORY_ICONS[c.iconSlot] ?? BookOpen;
            const count = offeringCountByCategory(c.slug);
            return (
              <article
                key={c.slug}
                className="flex flex-col gap-3 rounded-xl border bg-card p-5 shadow-sm transition-shadow hover:shadow-md"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="font-semibold">{c.title}</h3>
                <p className="text-sm text-muted-foreground">{c.shortDescription}</p>
                <p className="text-xs font-medium text-muted-foreground">
                  {count} offering{count === 1 ? "" : "s"}
                </p>
                <Button asChild variant="outline" size="sm" className="mt-auto self-start">
                  <Link to="/courses/category/$slug" params={{ slug: c.slug }}>
                    View
                  </Link>
                </Button>
              </article>
            );
          })}
        </div>
      </section>

      {/* All offerings */}
      <section id="offerings" className="scroll-mt-20 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-xl font-semibold">All offerings</h2>
          <div className="flex flex-wrap gap-2">
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All categories</SelectItem>
                {CATEGORIES.map((c) => (
                  <SelectItem key={c.slug} value={c.slug}>
                    {c.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={sort} onValueChange={(v) => setSort(v as typeof sort)}>
              <SelectTrigger className="w-44">
                <SelectValue placeholder="Sort" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="display">Recommended</SelectItem>
                <SelectItem value="priceAsc">Price: low to high</SelectItem>
                <SelectItem value="priceDesc">Price: high to low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.length === 0 ? (
            <EmptyState label="No offerings match the current filters." />
          ) : (
            filtered.map((o) => <OfferingCard key={o.slug} offering={o} />)
          )}
        </div>
      </section>

      {/* Combos teaser */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-3">
          <h2 className="text-xl font-semibold">Save more with combos</h2>
          <Button asChild variant="outline" size="sm">
            <Link to="/courses/combos">Explore Combos</Link>
          </Button>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {COMBOS.length === 0 && <EmptyState label="Combos are coming soon." />}
          {COMBOS.slice(0, 3).map((c) => (
            <article
              key={c.slug}
              className="flex flex-col gap-3 rounded-xl border bg-card p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <h3 className="font-semibold">{c.title}</h3>
              <p className="text-sm text-muted-foreground">{c.summary}</p>
              <p className="text-sm">
                <span className="font-semibold">{formatPrice(c.priceCurrent)}</span>
                <span className="ml-2 text-xs font-medium text-emerald-700">{c.savingsLabel}</span>
              </p>
              <div className="mt-auto flex gap-2 pt-1">
                <Button asChild variant="outline" size="sm">
                  <Link to="/courses/combos">View</Link>
                </Button>
                <Button
                  size="sm"
                  onClick={() => {
                    cartStore.add(c.slug, "combo");
                    lightboxStore.open("L1", { title: c.title, price: c.priceCurrent });
                  }}
                >
                  Add Combo
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Footer CTA */}
      <section className="rounded-2xl border bg-muted/30 p-8 text-center sm:p-10">
        <h2 className="text-xl font-semibold">Not sure which program fits you?</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
          Tell us your goals and we'll help you pick the right offering or combo for your placement
          season.
        </p>
        <Button className="mt-5" onClick={() => lightboxStore.open("L5")}>
          Talk to us
        </Button>
      </section>
    </div>
  );
}

function EmptyState({ label }: { label: string }) {
  return (
    <div className="col-span-full rounded-xl border bg-muted/20 p-8 text-center text-sm text-muted-foreground">
      {label}
    </div>
  );
}
