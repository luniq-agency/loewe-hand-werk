"use client";

import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { useState } from "react";
import { Dropdown } from "primereact/dropdown";
import { Dialog } from "primereact/dialog";
import { InputTextarea } from 'primereact/inputtextarea';

interface EventOption {
  id: number;
  title: string;
}


export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    leistung: "",
    email: "",
    telefon: "",
    notiz: "",
  });

  const options = [
    {label: "Bodenarbeiten"},
    {  label: "Fassadenarbeiten" },
    {  label: "Kreativtechnik" },
    {  label: "Malerarbeiten" },
    {  label: "Schimmelentfernung" },
    {  label: "Trockenbau" },
    {  label: "Wärmedämmung" },
  ]

  const [visible, setVisible] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    console.log(form);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload = {
      name: form.name,
      email: form.email,
      telefon: form.telefon,
      created_at: new Date().toISOString(),
      leistung: form.leistung,
    };

    console.log(payload)

    const res = await fetch("/api/reservation", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      setSuccess(true);

      // Formular leeren
      setForm({
        name: "",
        telefon: "",
        email: "",
        leistung: "",
        notiz: "",
      });

      // Dialog schließen
      setTimeout(() => setVisible(false), 800);
    } else {
      alert("Fehler beim Speichern der Reservierung");
    }
  };

  return (
    <>
          <form onSubmit={handleSubmit} style={{width:"100%"}}>
            <label htmlFor="vorname">Ihr Name</label>
            <InputText
              id="name"
              name="name"
              placeholder="Vor- und Nachname"
              value={form.name}
              onChange={handleChange}
            />

            <label htmlFor="email">E-Mail</label>
            <InputText
              id="email"
              name="email"
              placeholder="Ihre E-Mail-Adresse"
              value={form.email}
              onChange={handleChange}
            />
            <label htmlFor="email">Telefonnummer</label>
            <InputText
              id="telefon"
              name="telefon"
              placeholder="Ihre Telefonnummer"
              value={form.email}
              onChange={handleChange}
            />

            <label>Gewünschte Leistung</label>
            <Dropdown
              optionLabel="label"
              options={options}
              value={form.leistung}
              onChange={(e) => setForm({ ...form, leistung: e.value })}
              placeholder="Bitte Leistung auswählen"
            />

<label>Ihre Nachricht an uns</label>
            <InputTextarea
              id="notiz"
              name="notiz"
              placeholder="Anmerkungen/Kommentare"
              value={form.notiz}
              onChange={handleChange}
            />

            <Button type="submit" label="Absenden" className="mt-4" />
          </form>
    </>
  );
}
