import L from "leaflet";

// Fix for default marker icons in Next.js
// See: https://github.com/Leaflet/Leaflet/issues/4968
// biome-ignore lint/suspicious/noExplicitAny: Required for Leaflet icon fix workaround
delete (L.Icon.Default.prototype as any)._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

export default L;
