// app/components/ClientEmbeddedCheckout.tsx
"use client";

import dynamic from "next/dynamic";

export const ClientEmbeddedCheckout = dynamic(
  () => import("./EmbeddedCheckout"), // die eigentliche Client-Komponente
  { ssr: false }
);
