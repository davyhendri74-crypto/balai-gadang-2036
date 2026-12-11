import fs from "node:fs";
import process from "node:process";

const files = ["index.html", "command-center/index.html", "digital-twin/index.html"];
const errors = [];
const warnings = [];
for (const file of files) {
  if (!fs.existsSync(file)) { if (file === "index.html") errors.push(`Missing required ${file}`); else warnings.push(`Optional module not found: ${file}`); continue; }
  const html = fs.readFileSync(file, "utf8");
  if (!/<html\\b/i.test(html) || !/<head[ >]/i.test(html) || !/<body[ >]/i.test(html)) errors.push(`${file}: missing core HTML document structure`);
  if (!/<meta[^>]+charset=/i.test(html)) errors.push(`${file}: missing charset declaration`);
  if (!/<meta[^>]+name=["']viewport["']/i.test(html)) errors.push(`${file}: missing responsive viewport`);
  if (/<script[^>]+src=["']https?:/i.test(html)) errors.push(`${file}: remote script dependency detected; review supply-chain risk`);
  if (/service_role|service-role|sb_secret_[A-Za-z0-9_-]+/i.test(html)) errors.push(`${file}: possible privileged secret in browser source`);
  if (/<img\\b(?![^>]*\\balt=)/i.test(html)) errors.push(`${file}: image element without alt text`);
  if (/<button\\b(?![^>]*\\b(type|onclick|aria-label)=)/i.test(html)) warnings.push(`${file}: button may need explicit type or accessible name`);
  if (/lorem ipsum|TODO:.*production/i.test(html)) warnings.push(`${file}: placeholder text found`);
}
const cc = fs.existsSync("command-center/index.html") ? fs.readFileSync("command-center/index.html","utf8") : "";
if (cc && !/prototype|belum terhubung|not connected|not verified/i.test(cc)) errors.push("Command Center must clearly disclose prototype/live-data status.");
if (cc && !/aria-label|aria-labelledby/i.test(cc)) warnings.push("Command Center: add accessible labels to interactive regions.");
console.log("Balai Gadang 2036 quality gate");
for (const w of warnings) console.log("WARN:", w);
for (const e of errors) console.error("FAIL:", e);
if (errors.length) process.exit(1);
console.log(`PASS: ${files.length} HTML entry points inspected; ${warnings.length} warning(s).`);
