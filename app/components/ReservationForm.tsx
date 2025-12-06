"use client";

import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { useState } from "react";
import { Dropdown } from "primereact/dropdown";
import { Dialog } from "primereact/dialog";

interface EventOption {
  id: number;
  title: string;
}

interface ReservationFormProps {
  events: EventOption[];
}

export default function ReservationForm({ events }: ReservationFormProps) {
  const [form, setForm] = useState({
    event: "",
    vorname: "",
    nachname: "",
    telefonnummer: "",
    anzahl: 0,
  });

  const [visible, setVisible] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const numbers = Array.from({ length: 10 }, (_, i) => ({ value: i + 1 }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload = {
      event: form.event,
      vorname: form.vorname,
      nachname: form.nachname,
      phone: form.telefonnummer,
      amount_people: form.anzahl,
      created_at: new Date().toISOString(),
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
        event: "",
        vorname: "",
        nachname: "",
        telefonnummer: "",
        anzahl: 0,
      });

      // Dialog schließen
      setTimeout(() => setVisible(false), 800);
    } else {
      alert("Fehler beim Speichern der Reservierung");
    }
  };

  return (
    <>
      <Dialog
        draggable={false}
        visible={visible}
        style={{ width: "50vw", padding: 16 }}
        onHide={() => setVisible(false)}
      >
        {success ? (
          <div className="text-center py-6 text-xl">
            🎉 <strong>Danke!</strong><br />
            Deine Reservierung wurde an uns übermittelt.
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <label htmlFor="vorname">Vorname</label>
            <InputText
              id="vorname"
              name="vorname"
              placeholder="Dein Vorname"
              value={form.vorname}
              onChange={handleChange}
            />

            <label htmlFor="nachname">Nachname</label>
            <InputText
              id="nachname"
              name="nachname"
              placeholder="Dein Nachname"
              value={form.nachname}
              onChange={handleChange}
            />

            <label htmlFor="telefonnummer">Telefonnummer</label>
            <InputText
              id="telefonnummer"
              name="telefonnummer"
              placeholder="Handynummer"
              value={form.telefonnummer}
              onChange={handleChange}
            />

            <label>Anzahl der Personen</label>
            <Dropdown
              optionLabel="value"
              options={numbers}
              value={form.anzahl}
              onChange={(e) => setForm({ ...form, anzahl: e.value })}
              placeholder="Personen auswählen"
            />

            <Button type="submit" label="Tisch reservieren" className="mt-4" />
          </form>
        )}
      </Dialog>

      {/* Event Dropdown (außerhalb des Dialogs) */}
      <h2 style={{marginTop:"2rem"}}>Reservierung</h2>
      <Dropdown
        options={events}
        optionLabel="title"
        optionValue="id"
        value={form.event}
        style={{width:"100%",maxWidth:400,margin:"1rem 0rem"}}
        placeholder="Event auswählen"
        onChange={(e) => setForm({ ...form, event: e.value })}
      />

      <Button
        label="Tisch reservieren"
        style={{width:"100%",maxWidth:400}}
        onClick={() => {
          setSuccess(false); // damit der Danke-Text nicht hängenbleibt
          setVisible(true);
        }}
      />
    </>
  );
}
