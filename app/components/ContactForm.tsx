"use client";

import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";
import { InputTextarea } from "primereact/inputtextarea";
import { useState } from "react";
import Link from "next/link";
import Button from "./buttons/Button";
import { createContact } from "../actions/contact/contact";

const options = [
  { label: "Bodenarbeiten" },
  { label: "Fassadenarbeiten" },
  { label: "Fugenlose Oberflächen" },
  { label: "Kreativtechnik" },
  { label: "Malerarbeiten" },
  { label: "Schimmelentfernung" },
  { label: "Trockenbau" },
  { label: "Wärmedämmung" },
  { label: "Wasserschaden" },
];

const emptyForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  service: "",
  message: "",
  website: "", // Honeypot
};

const fullWidth: React.CSSProperties = { gridColumn: "1 / -1" };

export default function ContactForm() {
  const [form, setForm] = useState(emptyForm);
  const [privacy, setPrivacy] = useState(false);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;

    if (!privacy) {
      setStatus({ type: "error", text: "Bitte stimmen Sie der Datenschutzerklärung zu." });
      return;
    }

    setSending(true);
    setStatus(null);

    try {
      const result = await createContact(form);

      if (result.success) {
        setForm(emptyForm);
        setPrivacy(false);
        setStatus({ type: "success", text: "Vielen Dank für Ihre Anfrage! Wir melden uns schnellstmöglich bei Ihnen." });
      } else {
        setStatus({ type: "error", text: result.error });
      }
    } catch {
      setStatus({ type: "error", text: "Ihre Anfrage konnte leider nicht gesendet werden. Bitte versuchen Sie es erneut." });
    } finally {
      setSending(false);
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit} style={{ width: "100%" }}>
      <InputText
        id="firstName"
        name="firstName"
        placeholder="Vorname"
        autoComplete="given-name"
        required
        value={form.firstName}
        onChange={handleChange}
      />

      <InputText
        id="lastName"
        name="lastName"
        placeholder="Nachname"
        autoComplete="family-name"
        required
        value={form.lastName}
        onChange={handleChange}
      />

      <InputText
        id="email"
        name="email"
        type="email"
        placeholder="Ihre E-Mail-Adresse"
        autoComplete="email"
        required
        value={form.email}
        onChange={handleChange}
      />

      <InputText
        id="phone"
        name="phone"
        type="tel"
        placeholder="Ihre Telefonnummer"
        autoComplete="tel"
        value={form.phone}
        onChange={handleChange}
      />
      <InputTextarea
        id="message"
        name="message"
        placeholder="Ihr Anliegen"
        value={form.message}
        onChange={handleChange}
        autoResize={true}
        rows={1}
        style={fullWidth}
      />
      {/* Honeypot: für Menschen unsichtbar, Bots füllen es aus */}
      <input
        type="text"
        name="website"
        value={form.website}
        onChange={handleChange}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }}
      />
      <label style={{ ...fullWidth, alignItems: "flex-start", display: "flex", fontSize: "0.85rem", fontWeight: 400, gap: "0.75rem", textAlign: "left", textTransform: "none" }}>
        <input
          type="checkbox"
          checked={privacy}
          onChange={(e) => setPrivacy(e.target.checked)}
          required
          style={{ marginTop: 4 }}
        />
        <span>
          Ich stimme der <Link href="/datenschutz" className="link-inline">Datenschutzerklärung</Link> zu und bin
          damit einverstanden, dass meine Angaben zur Bearbeitung meiner Anfrage gespeichert werden.
        </span>
      </label>
      {status && (
        <p
          role={status.type === "error" ? "alert" : "status"}
          style={{ ...fullWidth, color: status.type === "error" ? "var(--earth-red)" : "var(--smoke-green)", fontWeight: 600 }}
        >
          {status.text}
        </p>
      )}

      <div style={fullWidth}>
        <Button type="submit" label={sending ? "Wird gesendet …" : "Absenden"} disabled={sending} />
      </div>
    </form>
  );
}
