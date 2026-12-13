"use server";

import { createClient } from "@/lib/supabase/server";
import { Contact } from "@/lib/types/types";

export type ContactFormInput = {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  service?: string;
  message?: string;
  /** Honeypot gegen Spam-Bots – bleibt bei echten Nutzern leer */
  website?: string;
};

export type ContactResult = { success: true } | { success: false; error: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const clean = (value: string | undefined, max: number) => (value ?? "").trim().slice(0, max);

/**
 * Legt einen Kontakt-Eintrag aus dem Kontaktformular an.
 * Server Actions sind öffentlich aufrufbar – deshalb werden hier nur die
 * erlaubten Felder übernommen und serverseitig geprüft.
 */
export async function createContact(input: ContactFormInput): Promise<ContactResult> {
  // Bot hat das versteckte Feld ausgefüllt: so tun, als wäre alles gut
  if (input.website) return { success: true };

  const firstName = clean(input.firstName, 100);
  const lastName = clean(input.lastName, 100);
  const email = clean(input.email, 200);
  const phone = clean(input.phone, 50);
  const service = clean(input.service, 100);
  const note = clean(input.message, 5000);

  if (!firstName || !lastName) {
    return { success: false, error: "Bitte geben Sie Ihren Vor- und Nachnamen an." };
  }
  if (!EMAIL_PATTERN.test(email)) {
    return { success: false, error: "Bitte geben Sie eine gültige E-Mail-Adresse an." };
  }

  // Die Tabelle hat kein eigenes Feld für die Leistung – sie steht am Anfang der Nachricht
  const message = [service && `Leistung: ${service}`, note].filter(Boolean).join("\n\n");

  const payload: Partial<Contact> = {
    contact_name_first: firstName,
    contact_name_last: lastName,
    contact_email: email,
    contact_phone: phone,
    message,
    source: "website",
  };

  const supabase = await createClient();
  const { error } = await supabase.from("contact").insert(payload);

  if (error) {
    console.error("createContact:", error);
    return {
      success: false,
      error: "Ihre Anfrage konnte leider nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie uns eine E-Mail.",
    };
  }

  return { success: true };
}
