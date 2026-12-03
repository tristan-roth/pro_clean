"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect, useState } from "react";
import {
  CircleMarker,
  GeoJSON,
  MapContainer,
  Marker,
  Popup,
  Tooltip,
  TileLayer,
  useMap,
  useMapEvents,
} from "react-leaflet";
import type { GeoJsonObject } from "geojson";
import { CITIES } from "@/lib/services";
import vosges from "@/data/geo/vosges-88.json";
import hauteMarne from "@/data/geo/haute-marne-52.json";

const baseIcon = L.divIcon({
  className: "",
  html: '<div style="background:#0B1B33;color:#F5F3EE;font:600 12px/1 system-ui;padding:6px 10px;border-radius:999px;white-space:nowrap;box-shadow:0 4px 12px rgb(11 27 51/.3)">Base</div>',
  iconSize: [48, 26],
  iconAnchor: [24, 13],
});

const style = {
  color: "#1D5FD6",
  weight: 1.5,
  fillColor: "#1D5FD6",
  fillOpacity: 0.12,
};

/** Cadre tous les contours et tous les points. */
function FitAll() {
  const map = useMap();
  useEffect(() => {
    const b = L.latLngBounds(
      CITIES.map((c) => [c.lat, c.lng] as [number, number]),
    );
    for (const g of [vosges, hauteMarne])
      b.extend(L.geoJSON(g as unknown as GeoJsonObject).getBounds());
    map.fitBounds(b, { padding: [24, 24] });
  }, [map]);
  return null;
}

/** Au-delà de ce zoom, on voit la ville sur le fond de carte : les points bleus s'effacent. */
const HIDE_DOTS_AT_ZOOM = 12;

function directionsUrl(name: string) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${name}, France`)}`;
}

function DirectionsLink({ name }: { name: string }) {
  return (
    <span className="block font-sans">
      <strong className="block text-sm text-ink">{name}</strong>
      <a
        href={directionsUrl(name)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-1 inline-block text-sm font-semibold text-blue underline underline-offset-2"
      >
        Itinéraire Google Maps ↗
      </a>
    </span>
  );
}

function CityDots() {
  const map = useMap();
  const [zoom, setZoom] = useState(() => map.getZoom());
  useMapEvents({ zoomend: () => setZoom(map.getZoom()) });
  if (zoom >= HIDE_DOTS_AT_ZOOM) return null;
  return (
    <>
      {CITIES.slice(1).map((c) => (
        <CircleMarker
          key={c.name}
          center={[c.lat, c.lng]}
          radius={6}
          pathOptions={{ color: "#fff", weight: 2, fillColor: "#1D5FD6", fillOpacity: 1 }}
        >
          <Tooltip direction="top">{c.name}</Tooltip>
          <Popup>
            <DirectionsLink name={c.name} />
          </Popup>
        </CircleMarker>
      ))}
    </>
  );
}

export default function ZoneMap() {
  const base = CITIES[0];
  const touch =
    typeof window !== "undefined" &&
    window.matchMedia("(pointer: coarse)").matches;
  return (
    <div className="zone-map h-full w-full">
      <style>
        {
          ".zone-map .leaflet-tile-pane{filter:grayscale(.6) contrast(.95) brightness(1.05)}"
        }
      </style>
      <MapContainer
        center={[48.2, 5.6]}
        zoom={8}
        scrollWheelZoom={false}
        dragging={!touch}
        style={{ height: "100%", width: "100%" }}
        aria-label="Carte de la zone d'intervention : Vosges, Haute-Marne et Meurthe-et-Moselle"
      >
        <TileLayer
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          maxZoom={19}
        />
        <FitAll />
        <GeoJSON
          data={vosges as unknown as GeoJsonObject}
          style={() => style}
        />
        <GeoJSON
          data={hauteMarne as unknown as GeoJsonObject}
          style={() => style}
        />
        <CityDots />
        <Marker
          position={[base.lat, base.lng]}
          icon={baseIcon}
          keyboard={false}
        >
          <Tooltip direction="top" offset={[0, -12]}>
            Liffol-le-Grand
          </Tooltip>
          <Popup>
            <DirectionsLink name={base.name} />
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}
