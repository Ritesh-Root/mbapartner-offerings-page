import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MBA Partner — Courses Prototype" },
      {
        name: "description",
        content: "Skeleton prototype for the MBA Partner courses experience.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 text-center">
      <span className="inline-flex items-center rounded-full border bg-muted/40 px-3 py-1 text-xs font-medium text-muted-foreground">
        For MBA students
      </span>
      <h1 className="mt-5 text-balance text-4xl font-bold tracking-tight sm:text-5xl">
        Everything you need to stand out — placements, projects and competitions.
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-pretty text-muted-foreground">
        Explore MBA Partner's offerings, compare combos, and enrol in the programs that get you
        interview-ready and portfolio-strong.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/courses"
          className="inline-flex items-center rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Explore Courses
        </Link>
        <Link
          to="/courses/combos"
          className="inline-flex items-center rounded-md border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-accent"
        >
          View Combos
        </Link>
      </div>
    </div>
  );
}
