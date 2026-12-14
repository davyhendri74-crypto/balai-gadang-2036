import fs from "node:fs";
import process from "node:process";

const file = process.argv[2];
if (!file) {
  console.error("Usage: node scripts/validate-spatial-catalogue.mjs <export.json>");
  process.exit(2);
}
let payload;
try { payload = JSON.parse(fs.readFileSync(file, "utf8")); }
catch (error) { console.error("Invalid JSON:", error.message); process.exit(2); }
const layers = Array.isArray(payload) ? payload : payload.layers;
if (!Array.isArray(layers)) {
  console.error("Expected an array or an export object with a layers array.");
  process.exit(2);
}
const required = ["id","name","theme","format","geometry","crs","extent","source","acquired","version","license","validation"];
const formats = new Set(["GeoPackage","GeoJSON","Shapefile","GeoTIFF","Cloud Optimized GeoTIFF","PostGIS table","Other"]);
const geometries = new Set(["Point","LineString","Polygon","Multi geometry","Raster","Table / non-spatial"]);
const licenses = new Set(["Public","Internal","Restricted","Confidential"]);
const states = new Set(["Unreviewed","In review","Validated","Rejected"]);
const errors = [];
const ids = new Set();
layers.forEach((x,i) => {
  const at = `layers[${i}]`;
  if (!x || typeof x !== "object" || Array.isArray(x)) { errors.push(`${at}: expected object`); return; }
  for (const k of required) if (typeof x[k] !== "string" || !x[k].trim()) errors.push(`${at}.${k}: required non-empty string`);
  if (x.id && ids.has(x.id)) errors.push(`${at}.id: duplicate identifier ${x.id}`);
  if (x.id) ids.add(x.id);
  if (x.format && !formats.has(x.format)) errors.push(`${at}.format: unsupported value`);
  if (x.geometry && !geometries.has(x.geometry)) errors.push(`${at}.geometry: unsupported value`);
  if (x.license && !licenses.has(x.license)) errors.push(`${at}.license: unsupported value`);
  if (x.validation && !states.has(x.validation)) errors.push(`${at}.validation: unsupported value`);
  if (x.crs && !/^EPSG:[0-9]{4,6}$/.test(x.crs)) errors.push(`${at}.crs: expected EPSG:#### identifier`);
  if (x.checksum && !/^[a-f0-9]{64}$/i.test(x.checksum)) errors.push(`${at}.checksum: expected 64 hexadecimal characters`);
  if (x.url && !/^https:\/\//i.test(x.url) && !/^[A-Za-z0-9._:-]+$/.test(x.url)) errors.push(`${at}.url: expected HTTPS URL or document identifier`);
});
if (errors.length) {
  console.error(`FAIL: ${errors.length} validation issue(s)`);
  for (const e of errors) console.error(" -", e);
  process.exit(1);
}
console.log(`PASS: ${layers.length} spatial layer record(s) passed structural validation.`);
console.log("Note: this validates metadata only, not the underlying raster/vector files, CRS transformation, topology or positional accuracy.");
