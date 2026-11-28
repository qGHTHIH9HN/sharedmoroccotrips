"use client";
import {usePathname} from "next/navigation";
export default function SiteSkipLink(){const path=usePathname();if(path.startsWith("/journey-preview/"))return null;return <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:bg-white focus:p-4">Skip to content</a>}
