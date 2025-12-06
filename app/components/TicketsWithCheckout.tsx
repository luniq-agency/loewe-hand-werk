"use client";

import { useState } from "react";
import TicketsDialog from "./TicketsDialog";
import CheckoutEmbed from "./EmbeddedCheckout";
import type { TicketType, CheckoutItem } from "./your-types"; // Pfad anpassen

interface TicketsWithCheckoutProps {
  tickets: TicketType[];
}

export function TicketsWithCheckout({ tickets }: TicketsWithCheckoutProps) {
  const [checkoutItems, setCheckoutItems] = useState<CheckoutItem[]>([]);

  return (
    <>
      <TicketsDialog
        tickets={tickets}
        onCheckout={(items: CheckoutItem[]) => setCheckoutItems(items)}
      />

      {checkoutItems.length > 0 && (
        <CheckoutEmbed
          items={checkoutItems}
          onClose={() => setCheckoutItems([])}
        />
      )}
    </>
  );
}
