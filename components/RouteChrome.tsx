"use client";
import { usePathname } from "next/navigation";
export default function RouteChrome({
  children,
}: {
  children: React.ReactNode;
}) {
  const path = usePathname();
  return path === "/" || path === "/journey-preview" || path.startsWith("/journey-preview/") ? null : children;
}
