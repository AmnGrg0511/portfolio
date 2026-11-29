// Generates src/lib/land-paths.ts: Natural Earth 110m land polygons projected
// with the same orthographic math as src/components/globe.tsx (centered on
// Faridabad), keeping only the front hemisphere. Committed output keeps the
// runtime dependency-free — re-run only if the projection center changes:
//   curl -o /tmp/land110.json https://raw.githubusercontent.com/martynafford/natural-earth-geojson/master/110m/physical/ne_110m_land.json
//   node scripts/generate-land-paths.mjs /tmp/land110.json
import { writeFileSync, readFileSync } from "node:fs";

const R = 90;
const LAT0 = 28.3379; // must match src/components/globe.tsx
const LON0 = 77.3351;

const rad = (d) => (d * Math.PI) / 180;
const PHI0 = rad(LAT0);

function project(lon, lat) {
  const φ = rad(lat);
  const λ = rad(lon - LON0);
  const x = R * Math.cos(φ) * Math.sin(λ);
  const y = -R * (Math.sin(φ) * Math.cos(PHI0) - Math.cos(φ) * Math.sin(PHI0) * Math.cos(λ));
  const z = Math.cos(φ) * Math.cos(PHI0) * Math.cos(λ) + Math.sin(φ) * Math.sin(PHI0);
  return { x, y, z };
}

// front-hemisphere segments of one ring
function ringSegments(ring) {
  const segments = [];
  let cur = "";
  let pen = false;
  for (const [lon, lat] of ring) {
    const p = project(lon, lat);
    if (p.z >= 0) {
      cur += `${pen ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
      pen = true;
    } else if (pen) {
      segments.push(cur);
      cur = "";
      pen = false;
    }
  }
  if (pen) segments.push(cur);
  return segments.filter((s) => s.length > 12); // drop 1-point slivers
}

const geo = JSON.parse(readFileSync(process.argv[2] || "/tmp/opencode/land110.json", "utf8"));
const paths = [];
for (const feature of geo.features) {
  const geom = feature.geometry;
  const polys = geom.type === "Polygon" ? [geom.coordinates] : geom.type === "MultiPolygon" ? geom.coordinates : [];
  for (const poly of polys) {
    for (const ring of poly) {
      paths.push(...ringSegments(ring));
    }
  }
}

const body = paths.map((d) => `"${d}"`).join(",\n  ");
const out = `// GENERATED FILE — do not edit by hand.
// Land outlines from Natural Earth 110m, projected orthographically with the
// center on Faridabad (28.41N, 77.31E), front hemisphere only.
// Regenerate with scripts/generate-land-paths.mjs if the projection center
// changes (must stay in sync with src/components/globe.tsx).
export const landPaths: string[] = [
  ${body},
];
`;
writeFileSync(new URL("../src/lib/land-paths.ts", import.meta.url), out);
console.log(`wrote ${paths.length} path segments`);
