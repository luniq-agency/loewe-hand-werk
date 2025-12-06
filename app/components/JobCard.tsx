"use client";

import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { useState } from "react";

interface JobProps {
  title: string;
  description: string;
  jobId: number;
}

export default function JobCard(props: JobProps) {
  const [form, setForm] = useState({
    applicant_name: "",
    applicant_phone_number: "",
    applicant_ig_name: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    // 🕓 automatisches Hinzufügen von Job-ID und aktuellem Datum
    const applicationData = {
      ...form,
      job: props.jobId, // Referenz zum Job
      application_date: new Date().toISOString(), // aktuelles Datum im ISO-Format
    };

    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(applicationData),
      });

      if (res.ok) {
        setSuccess(true);
        setForm({
          applicant_name: "",
          applicant_phone_number: "",
          applicant_ig_name: "",
        });
      } else {
        const err = await res.json();
        alert("Fehler beim Absenden der Bewerbung: " + err.error);
      }
    } catch (error) {
      console.error("Fehler beim Absenden:", error);
      alert("Ein Fehler ist aufgetreten.");
    } finally {
      setLoading(false);
    }
  };

  const isFormValid =
  form.applicant_name.trim() !== "" &&
  form.applicant_phone_number.trim() !== "" &&
  form.applicant_ig_name.trim() !== "";

  return (
    <div className="job-container">
      <h3>{props.title}</h3>
      <span style={{ marginBottom: "1rem", marginTop: "0.5rem"}}>{props.description}</span>

      <form onSubmit={handleSubmit}>
        <label htmlFor="applicant_name">Name</label>
        <InputText
          id="applicant_name"
          name="applicant_name"
          placeholder="Dein Vor- und Nachname"
          value={form.applicant_name}
          onChange={handleChange}
        />

        <label htmlFor="applicant_phone_number">Telefonnummer</label>
        <InputText
          id="applicant_phone_number"
          name="applicant_phone_number"
          placeholder="Deine Telefonnummer"
          value={form.applicant_phone_number}
          onChange={handleChange}
        />

        <label htmlFor="applicant_ig_name">IG Benutzername</label>
        <InputText
          id="applicant_ig_name"
          name="applicant_ig_name"
          placeholder="@"
          value={form.applicant_ig_name}
          onChange={handleChange}
        />

        <Button
          type="submit"
          label={loading ? "Wird gesendet..." : "Bewerbung absenden"}
          disabled={loading || !isFormValid}
        />

        {success && (
          <p className="success-msg">
            ✅ Bewerbung erfolgreich gesendet!
          </p>
        )}
      </form>
    </div>
  );
}
