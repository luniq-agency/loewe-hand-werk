"use client";

import { useState, useCallback, useMemo, useEffect } from "react";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog";
import { InputNumber, InputNumberValueChangeEvent } from "primereact/inputnumber";
import Link from "next/link";
import { ProgressSpinner } from "primereact/progressspinner";

interface TicketType {
  id: string;
  type_name: string;
  price_final: number;
  amount_remaining: number;
}

interface CheckoutItem {
  type_name: string;
  price_final: number;
  quantity: number;
}

interface TicketsDialogProps {
  tickets: TicketType[];
  /**
   * Optionaler Callback: wenn angegeben, wird selectedTickets an onCheckout übergeben.
   * onCheckout kann die Session erstellen oder etwas anderes tun (z.B. CheckoutEmbed öffnen).
   */
  onCheckout?: (items: CheckoutItem[]) => Promise<void> | void;
}

export default function TicketsDialog({ tickets, onCheckout }: TicketsDialogProps) {
  const [visible, setVisible] = useState(false);
  const [amounts, setAmounts] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(false);

  // init/refresh amounts whenever tickets change (safe)
  useEffect(() => {
    const initial: Record<string, number> = {};
    tickets.forEach(t => (initial[t.id] = 0));
    setAmounts(initial);
  }, [tickets]);

  const handleAmountChange = useCallback((ticketId: string, value: number) => {
    setAmounts(prev => ({
      ...prev,
      [ticketId]: value ?? 0,
    }));
  }, []);

  // total from amounts & tickets
  const total = useMemo(() => {
    return tickets.reduce((sum, ticket) => {
      const qty = amounts[ticket.id] ?? 0;
      return sum + qty * (Number(ticket.price_final) || 0);
    }, 0);
  }, [amounts, tickets]);

  // Build selected tickets from amounts
  const buildSelectedTickets = useCallback((): CheckoutItem[] => {
    return tickets
      .map(t => {
        const qty = amounts[t.id] ?? 0;
        if (!qty || qty <= 0) return null;
        return {
          type_name: t.type_name,
          price_final: Number(t.price_final),
          quantity: qty,
        } as CheckoutItem;
      })
      .filter(Boolean) as CheckoutItem[];
  }, [amounts, tickets]);

  // Default internal checkout (falls kein onCheckout prop übergeben wurde)
  const handleCheckout = useCallback(async (items: CheckoutItem[]) => {
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tickets: items }),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const data = await res.json();

      // Falls du Embedded Checkout nutzen willst, passe hier an (clientSecret statt URL)
      if (data.url) {
        window.location.href = data.url;
      } else if (data.clientSecret) {
        // Beispiel: Embedded Checkout Flow müsste hier aufgerufen / signalisiert werden
        console.warn("Embedded clientSecret erhalten, implementiere CheckoutEmbed im Parent.");
      } else {
        console.warn("Keine Checkout-URL oder clientSecret erhalten:", data);
        alert("Fehler: Keine Checkout-Daten erhalten.");
      }
    } catch (err) {
      console.error("Checkout failed:", err);
      alert("Fehler beim Starten des Bezahlvorgangs.");
    } finally {
      setLoading(false);
      // optional: setVisible(false);
    }
  }, []);

  // Wird auf dem Button ausgeführt
  const startCheckout = async () => {
    const items = buildSelectedTickets();
    if (items.length === 0) {
      alert("Bitte wähle mindestens ein Ticket aus.");
      return;
    }

    // wenn Parent Callback liefert → geben wir items weiter
    if (onCheckout) {
      try {
        setLoading(true);
        await onCheckout(items);
      } catch (err) {
        console.error("onCheckout error:", err);
        alert("Fehler beim Checkout (Parent).");
      } finally {
        setLoading(false);
      }
      return;
    }

    // sonst interner Ablauf
    await handleCheckout(items);
  };

  const handleOpenDialog = () => {
    // re-init (optional, useEffect oben sollte es bereits tun)
    const initialAmounts: Record<string, number> = {};
    tickets.forEach(t => (initialAmounts[t.id] = 0));
    setAmounts(initialAmounts);
    setVisible(true);
  };

  return (
    <>
      <div className="event-buy-button-wrapper">
        <Button id="event-buy-button" label="Tickets kaufen" onClick={handleOpenDialog} />
      </div>

      <Dialog visible={visible} onHide={() => setVisible(false)} dismissableMask={true}>
        <div className="cart-column">
          {tickets.length === 0 ? (
            <p>Keine Tickets verfügbar.</p>
          ) : (
            tickets.map(ticket => {
              const currentValue = amounts[ticket.id] ?? 0;
              const maxAmount = ticket.amount_remaining > 0 ? ticket.amount_remaining : undefined;

              return (
                <div key={ticket.id} className="ticket-row" style={{ marginBottom: "1rem", border: "1px solid #ccc", padding: "1rem" }}>
                  <div className="ticket-header-row" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <div style={{ fontWeight: 700 }}>{ticket.type_name}</div>
                      <div>Preis: {Number(ticket.price_final).toFixed(2)} €</div>
                    </div>
                    <div className="counter-box">
                      <InputNumber
                        value={currentValue}
                        onValueChange={(e: InputNumberValueChangeEvent) => {
                          const newValue = e.value ?? 0;
                          handleAmountChange(ticket.id, newValue);
                        }}
                        showButtons
                        buttonLayout="horizontal"
                        decrementButtonIcon="pi pi-minus"
                        incrementButtonIcon="pi pi-plus"
                        min={0}
                        max={maxAmount}
                        step={1}
                        style={{ width: 112 }}
                        inputStyle={{ width: "3rem" }}
                        useGrouping={false}
                        disabled={ticket.amount_remaining <= 0}
                      />
                    </div>
                  </div>

                  {ticket.amount_remaining <= 0 && <div className="sold-out">Ausverkauft</div>}
                </div>
              );
            })
          )}

          {tickets.length > 0 && (
            <>
              <div style={{ marginTop: "1rem", fontWeight: 700, fontSize: "1.1rem" }}>
                Gesamtsumme: {total.toFixed(2)} €
              </div>

              <Button
                label={loading ? "Lädt..." : "Weiter zur Kasse"}
                onClick={startCheckout}
                disabled={loading || total <= 0}
                style={{ marginTop: "1.5rem", width: "100%" }}
                icon={loading ? "pi pi-spin pi-spinner" : undefined}
              />
            </>
          )}

          <p className="disclaimer" style={{ marginTop: "1rem" }}>
            Der Verkauf der Tickets erfolgt durch unseren Partner{" "}
            <a className="link-inline" href="https://luniqevents.de/" target="_blank" rel="noopener noreferrer">LUNIQ Events</a>.
            Es gelten unsere <Link className="link-inline" href="/agb">AGB</Link>.
          </p>
        </div>
      </Dialog>

      {loading && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0,0,0,0.5)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 9999
        }}>
          <ProgressSpinner />
        </div>
      )}
    </>
  );
}
