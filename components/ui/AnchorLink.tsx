"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import type { Locale } from "@/content/site";

/**
 * A link to a section of a page.
 *
 * On the target page itself it stays a bare `#hash`, so the browser smooth
 * scrolls without a navigation. From anywhere else (a footer page, the business
 * landing) it becomes a real route + hash, so the link actually leaves the page
 * instead of silently doing nothing.
 */
export function AnchorLink({
  locale,
  /** Page the anchor lives on, relative to the locale — "" is the home page. */
  page = "",
  hash,
  className,
  children,
  onClick,
  analytics,
}: {
  locale: Locale;
  page?: string;
  hash: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
  analytics?: string;
}) {
  const pathname = usePathname() ?? "";
  const target = `/${locale}${page}`;
  const onTargetPage = pathname === target || pathname === `${target}/`;

  if (onTargetPage) {
    return (
      <a
        href={hash}
        className={className}
        onClick={onClick}
        data-analytics={analytics}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={`${target}${hash}`}
      className={className}
      onClick={onClick}
      data-analytics={analytics}
    >
      {children}
    </Link>
  );
}
