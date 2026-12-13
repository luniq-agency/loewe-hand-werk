"use client";

import { useDarkNav } from "@/lib/navTheme";

/** In eine Seite einbauen, um dort die dunkle Navbar zu erzwingen (z.B. 404-Seite) */
export default function DarkNav() {
  useDarkNav();
  return null;
}
