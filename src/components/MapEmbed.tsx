"use client";

import { useEffect, useRef } from "react";
import { MapContainer, TileLayer, CircleMarker, GeoJSON, Tooltip, useMap } from "react-leaflet";
import type { LatLngTuple } from "leaflet";
import type { Feature, Geometry } from "geojson";
import "leaflet/dist/leaflet.css";

import vosgesGeo from "@/data/geo/vosges-88.json";
import hauteMarneGeo from "@/data/geo/haute-marne-52.json";

type City = {
  name: string;
  position: LatLngTuple;
  isBase?: boolean;
  onRequest?: boolean;
};

const VOSGES_CITIES: City[] = [
  { name: "Liffol-le-Grand", position: [48.3167, 5.85], isBase: true },
  { name: "Épinal", position: [48.173, 6.4497] },
  { name: "Vittel", position: [48.2036, 5.9503] },
  { name: "Contrexéville", position: [48.1808, 5.8867] },
  { name: "Neufchâteau", position: [48.3556, 5.6942] },
  { name: "Mirecourt", position: [48.2953, 6.1275] },
  { name: "Remiremont", position: [47.9922, 6.5919] },
];

const HAUTE_MARNE_CITIES: City[] = [
  { name: "Chaumont", position: [48.1113, 5.1394] },
  { name: "Saint-Dizier", position: [48.6367, 4.9506] },
  { name: "Langres", position: [47.8625, 5.335] },
  { name: "Bourbonne-les-Bains", position: [47.9556, 5.7519] },
  { name: "Nogent", position: [47.8264, 5.7186] },
  { name: "Joinville", position: [48.4417, 5.1414] },
];

const ON_REQUEST_CITIES: City[] = [{ name: "Nancy", position: [48.6921, 6.1844], onRequest: true }];

const ALL_CITIES = [...VOSGES_CITIES, ...HAUTE_MARNE_CITIES, ...ON_REQUEST_CITIES];

const VOSGES_ACCENT = "#6fb3cb";
const HAUTE_MARNE_ACCENT = "#a4d4e4";
const ON_REQUEST_ACCENT = "#94949e";

/** Cadre la vue sur l'ensemble des villes desservies, une fois la carte prête. */
function FitToCities() {
  const map = useMap();
  const hasFitted = useRef(false);

  useEffect(() => {
    if (hasFitted.current) return;
    hasFitted.current = true;
    const bounds = ALL_CITIES.map((city) => city.position) as LatLngTuple[];
    map.fitBounds(bounds, { padding: [28, 28] });
  }, [map]);

  return null;
}

function CityMarker({ city, accent }: { city: City; accent: string }) {
  return (
    <CircleMarker
      center={city.position}
      radius={city.isBase ? 7 : 5}
      pathOptions={{
        color: city.isBase ? "#cfe9f2" : accent,
        weight: city.isBase ? 2 : 1.5,
        fillColor: accent,
        fillOpacity: city.isBase ? 0.9 : 0.7,
        dashArray: city.onRequest ? "2 3" : undefined,
      }}
    >
      <Tooltip direction="top" offset={[0, -6]} opacity={1} className="map-tooltip">
        {city.name}
        {city.isBase ? " — base" : ""}
        {city.onRequest ? " — sur demande" : ""}
      </Tooltip>
    </CircleMarker>
  );
}

/**
 * Carte d'intervention réelle — fond de carte OpenStreetMap (tuiles sombres
 * CARTO Dark Matter, sans clé API), départements Vosges et Haute-Marne
 * colorés à partir de leurs contours officiels, villes desservies en repère.
 */
export default function MapEmbed() {
  const center: LatLngTuple = [48.15, 5.75];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/[0.06]">
      <MapContainer
        center={center}
        zoom={8}
        scrollWheelZoom={false}
        className="h-[320px] w-full sm:h-[380px]"
        attributionControl={false}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
        />

        <GeoJSON
          data={vosgesGeo as Feature<Geometry>}
          style={{
            color: VOSGES_ACCENT,
            weight: 1.5,
            opacity: 0.55,
            fillColor: VOSGES_ACCENT,
            fillOpacity: 0.1,
          }}
        />
        <GeoJSON
          data={hauteMarneGeo as Feature<Geometry>}
          style={{
            color: HAUTE_MARNE_ACCENT,
            weight: 1.5,
            opacity: 0.55,
            fillColor: HAUTE_MARNE_ACCENT,
            fillOpacity: 0.1,
          }}
        />

        <FitToCities />
        {VOSGES_CITIES.map((city) => (
          <CityMarker key={city.name} city={city} accent={VOSGES_ACCENT} />
        ))}
        {HAUTE_MARNE_CITIES.map((city) => (
          <CityMarker key={city.name} city={city} accent={HAUTE_MARNE_ACCENT} />
        ))}
        {ON_REQUEST_CITIES.map((city) => (
          <CityMarker key={city.name} city={city} accent={ON_REQUEST_ACCENT} />
        ))}
      </MapContainer>

      {/* Attribution — repositionnée en discret, dans la charte du site */}
      <div className="pointer-events-none absolute bottom-1.5 right-2 z-[400] text-[9px] text-silver-500/70">
        © OpenStreetMap &amp; CARTO
      </div>
    </div>
  );
}
