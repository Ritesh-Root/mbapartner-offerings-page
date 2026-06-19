import { createFileRoute, notFound } from "@tanstack/react-router";
import { Breadcrumbs } from "@/components/courses/Breadcrumbs";
import { OfferingCard } from "@/components/courses/OfferingCard";
import { getCategory, offeringsByCategory, type Category, type Offering } from "@/lib/courses-data";

export const Route = createFileRoute("/courses/category/$slug")({
  loader: ({ params }) => {
    const category = getCategory(params.slug);
    if (!category) throw notFound();
    return { category, offerings: offeringsByCategory(params.slug) };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.category.title ?? "Category"} — Courses` },
      {
        name: "description",
        content: loaderData?.category.shortDescription ?? "MBA Partner course category.",
      },
    ],
  }),
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-4 py-16 text-center text-sm text-muted-foreground">
      We couldn't find that category.
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="mx-auto max-w-3xl px-4 py-16 text-center text-sm text-destructive">
      Something went wrong: {error.message}
    </div>
  ),
  component: CategoryPage,
});

function CategoryPage() {
  const { category, offerings } = Route.useLoaderData() as {
    category: Category;
    offerings: Offering[];
  };
  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      <Breadcrumbs items={[{ label: "Courses", to: "/courses" }, { label: category.title }]} />
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">{category.title}</h1>
        <p className="max-w-2xl text-muted-foreground">{category.shortDescription}</p>
        <p className="text-sm text-muted-foreground">
          {offerings.length} offering{offerings.length === 1 ? "" : "s"}
        </p>
      </header>
      {offerings.length === 0 ? (
        <div className="rounded-xl border bg-muted/20 p-8 text-center text-sm text-muted-foreground">
          No offerings in this category yet — check back soon.
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {offerings.map((o) => (
            <OfferingCard key={o.slug} offering={o} />
          ))}
        </div>
      )}
    </div>
  );
}
