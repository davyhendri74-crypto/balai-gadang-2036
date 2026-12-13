import fs from "node:fs";
import process from "node:process";

const files = ["index.html", "command-center/index.html", "digital-twin/index.html", "data-observatory/index.html", "spatial-intelligence/index.html"];
const errors = [];
const warnings = [];
for (const file of files) {
  if (!fs.existsSync(file)) {
    if (file === "index.html") errors.push(`Missing required ${file}`);
    else warnings.push(`Optional module not found: ${file}`);
    continue;
  }
  const html = fs.readFileSync(file, "utf8");
  if (!/<html\b/i.test(html) || !/<head(?:\s|>)/i.test(html) || !/<body(?:\s|>)/i.test(html)) errors.push(`${file}: missing core HTML document structure`);
  if (!/<meta\b[^>]*charset\s*=/i.test(html)) errors.push(`${file}: missing charset declaration`);
  if (!/<meta\b[^>]*name=["']viewport["']/i.test(html)) errors.push(`${file}: missing responsive viewport`);
  if (/<script\b[^>]*src=["']https?:/i.test(html)) errors.push(`${file}: remote script dependency detected; review supply-chain risk`);
  if (/\bsb_secret_[A-Za-z0-9_-]{12,}/i.test(html) || /(?:service_role|service-role)\s*[:=]\s*["'][^"']{12,}/i.test(html)) errors.push(`${file}: possible privileged secret in browser source`);
  if (/<img\b(?![^>]*\balt\s*=)[^>]*>/i.test(html)) errors.push(`${file}: image element without alt text`);
  if (/<button\b(?![^>]*\b(?:type|onclick|aria-label)\s*=)[^>]*>/i.test(html)) warnings.push(`${file}: button may need explicit type or accessible name`);
  if (/lorem ipsum|TODO:.*production/i.test(html)) warnings.push(`${file}: placeholder text found`);
}
const cc = fs.existsSync("command-center/index.html") ? fs.readFileSync("command-center/index.html", "utf8") : "";
if (cc && !/prototype|belum terhubung|not connected|not verified/i.test(cc)) errors.push("Command Center must clearly disclose prototype/live-data status.");
if (cc && !/aria-label|aria-labelledby/i.test(cc)) warnings.push("Command Center: add accessible labels to interactive regions.");
const obs = fs.existsSync("data-observatory/index.html") ? fs.readFileSync("data-observatory/index.html", "utf8") : "";
if (obs && !/session-only|session only/i.test(obs)) errors.push("Data Observatory must disclose its local/session-only data status.");
if (obs && /fetch\s*\(|XMLHttpRequest|WebSocket/i.test(obs)) errors.push("Data Observatory prototype must not imply an unverified live connection.");
const gis = fs.existsSync("spatial-intelligence/index.html") ? fs.readFileSync("spatial-intelligence/index.html", "utf8") : "";
if (gis && !/session-only|session only/i.test(gis)) errors.push("Spatial Intelligence must disclose its local/session-only status.");
if (gis && /fetch\s*\(|XMLHttpRequest|WebSocket/i.test(gis)) errors.push("Spatial Intelligence prototype must not imply an unverified live GIS connection.");

if (gis && !/EPSG:/.test(gis)) errors.push("Spatial Intelligence must include EPSG identifier validation.");
const schemaPath = "data-contracts/spatial-layer.schema.json";
if (!fs.existsSync(schemaPath)) errors.push("Missing spatial metadata JSON Schema.");
else { try { JSON.parse(fs.readFileSync(schemaPath, "utf8")); } catch { errors.push("Spatial metadata JSON Schema is not valid JSON."); } }
if (!fs.existsSync("scripts/validate-spatial-catalogue.mjs")) errors.push("Missing spatial catalogue validator.");
console.log("Balai Gadang 2036 quality gate");
for (const warning of warnings) console.log("WARN:", warning);
for (const error of errors) console.error("FAIL:", error);
if (errors.length > 0) process.exit(1);
console.log(`PASS: ${files.length} HTML entry points inspected; ${warnings.length} warning(s).`);
