import { Link } from "@tanstack/react-router";
import { Fragment, type ReactNode } from "react";

export type Crumb = { label: string; to?: string; params?: Record<string, string> };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav className="text-sm text-muted-foreground" aria-label="Breadcrumb">
      {items.map((c, i) => {
        const isLast = i === items.length - 1;
        const node: ReactNode =
          c.to && !isLast ? (
            <Link to={c.to as never} params={c.params as never} className="hover:underline">
              {c.label}
            </Link>
          ) : (
            <span aria-current={isLast ? "page" : undefined}>{c.label}</span>
          );
        return (
          <Fragment key={i}>
            {i > 0 && <span className="mx-2">/</span>}
            {node}
          </Fragment>
        );
      })}
    </nav>
  );
}
