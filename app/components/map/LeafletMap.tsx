"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";

interface Props {
  lat: number;
  lng: number;
  zoom: number;
  title: string;
  address: string;
}

// Eigener Marker mit Logo – vermeidet die Standard-Icons von Leaflet (Bildpfade brechen im Bundler)
const markerIcon = L.divIcon({
  className: "map-marker",
  html: '<div class="map-marker-inner"><img src="/logo-transparent.png" alt="" /></div>',
  iconSize: [48, 48],
  iconAnchor: [24, 48],
  popupAnchor: [0, -48],
});

export default function LeafletMap({ lat, lng, zoom, title, address }: Props) {
  return (
    <MapContainer
      center={[lat, lng]}
      zoom={zoom}
      scrollWheelZoom={false} // verhindert Konflikte mit dem Seiten-Scrolling (Lenis)
      style={{ height: "100%", width: "100%" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>-Mitwirkende'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={[lat, lng]} icon={markerIcon}>
        <Popup>
          <strong>{title}</strong>
          <br />
          {address}
          <br />
          <a
            href={`https://www.openstreetmap.org/directions?to=${lat}%2C${lng}#map=17/${lat}/${lng}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Route planen
          </a>
        </Popup>
      </Marker>
    </MapContainer>
  );
}
