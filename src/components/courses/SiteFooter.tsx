import { Link } from "@tanstack/react-router";
import { GraduationCap } from "lucide-react";
import { lightboxStore } from "@/lib/lightbox-store";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t bg-muted/20">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-2 font-semibold tracking-tight">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <GraduationCap className="h-4 w-4" />
            </span>
            MBA Partner
          </span>
          <p className="max-w-xs text-sm text-muted-foreground">
            Career and academic support built for MBA students — placements, projects and
            competitions.
          </p>
        </div>
        <nav className="grid grid-cols-2 gap-x-12 gap-y-2 text-sm">
          <Link to="/courses" className="text-muted-foreground hover:text-foreground">
            Courses
          </Link>
          <Link to="/courses/combos" className="text-muted-foreground hover:text-foreground">
            Combos
          </Link>
          <Link to="/cart" className="text-muted-foreground hover:text-foreground">
            Cart
          </Link>
          <button
            type="button"
            onClick={() => lightboxStore.open("L5")}
            className="text-left text-muted-foreground hover:text-foreground"
          >
            Talk to us
          </button>
        </nav>
      </div>
      <div className="border-t">
        <div className="mx-auto max-w-6xl px-4 py-4 text-xs text-muted-foreground">
          © MBA Partner. Prototype — sample content for demonstration.
        </div>
      </div>
    </footer>
  );
}
