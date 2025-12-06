"use client";

import dynamic from "next/dynamic";

export const ClientTicketsDialog = dynamic(
  () => import("@/app/components/TicketsDialog"),
  { ssr: false }
);