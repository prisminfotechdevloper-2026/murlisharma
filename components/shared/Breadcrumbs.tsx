import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbsProps {
  currentLabel: string;
}

export default function Breadcrumbs({ currentLabel }: BreadcrumbsProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="w-full bg-surface-soft/80 border-b border-border-subtle/70 py-2"
    >
      <ol className="site-container flex flex-wrap items-center gap-1.5 text-[11px] sm:text-xs font-medium text-ink-muted">
        <li>
          <Link
            href="/"
            className="hover:text-brand font-bold transition-colors"
          >
            होम
          </Link>
        </li>
        <li aria-hidden="true">
          <ChevronRight className="w-3.5 h-3.5 text-gold" />
        </li>
        <li aria-current="page" className="font-bold text-brand truncate">
          {currentLabel}
        </li>
      </ol>
    </nav>
  );
}
