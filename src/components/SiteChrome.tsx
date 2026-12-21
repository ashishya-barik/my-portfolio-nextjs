"use client";

import { usePathname } from "next/navigation";
import CustomCursor from "./CustomCursor";
import Preloader from "./Preloader";

// The loading animation and custom cursor belong to the public website only - not the page editor.
export default function SiteChrome() {
  const pathname = usePathname();
  if (pathname?.startsWith("/page-editor")) return null;
  return (
    <>
      <CustomCursor />
      <Preloader />
    </>
  );
}
