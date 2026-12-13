"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import Button from "../buttons/Button";

// Leaflet greift auf window zu – deshalb nur im Browser laden
const LeafletMap = dynamic(() => import("./LeafletMap"), {
  ssr: false,
  loading: () => <div className="location-map-placeholder">Karte wird geladen …</div>,
});

const CONSENT_KEY = "lhw-map-consent";

function readConsent() {
  try {
    return localStorage.getItem(CONSENT_KEY) === "1";
  } catch {
    return false;
  }
}

function subscribeToStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

interface Props {
  /** Standard: LOEWE Meister. Hand. Werk., Kiefernweg 1, 72770 Reutlingen */
  lat?: number;
  lng?: number;
  zoom?: number;
  title?: string;
  address?: string;
  height?: number | string;
  /**
   * Karte erst nach Klick laden (Zwei-Klick-Lösung), da beim Laden der Kartenkacheln
   * die IP-Adresse an OpenStreetMap übertragen wird. Die Zustimmung wird gespeichert.
   */
  requireConsent?: boolean;
}

export default function LocationMap({
  lat = 48.4725899,
  lng = 9.1314308,
  zoom = 15,
  title = "LOEWE Meister. Hand. Werk.",
  address = "Kiefernweg 1, 72770 Reutlingen",
  height = 320,
  requireConsent = true,
}: Props) {
  // Gespeicherte Zustimmung lesen (auf dem Server immer "keine Zustimmung")
  const storedConsent = useSyncExternalStore(subscribeToStorage, readConsent, () => false);
  const [clicked, setClicked] = useState(false);
  const consent = !requireConsent || storedConsent || clicked;

  const loadMap = () => {
    try {
      localStorage.setItem(CONSENT_KEY, "1");
    } catch {}
    setClicked(true);
  };

  return (
    <div className="location-map" style={{ height }}>
      {consent ? (
        <LeafletMap lat={lat} lng={lng} zoom={zoom} title={title} address={address} />
      ) : (
        <div className="location-map-placeholder">
          <p>
            Mit dem Laden der Karte werden Daten an OpenStreetMap übertragen. Mehr dazu in unserer{" "}
            <Link href="/datenschutz" className="link-inline">Datenschutzerklärung</Link>.
          </p>
          <Button label="Karte laden" size="small" onClick={loadMap} />
        </div>
      )}
    </div>
  );
}
