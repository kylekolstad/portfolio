"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";

export function RouteScroll() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    if (pathname === "/projects" || pathname.startsWith("/projects/")) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [pathname]);

  return null;
}
