import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bg2036-spatial-test-"));
const validator = path.resolve("scripts/validate-spatial-catalogue.mjs");
const valid = {
  layers: [{
    id: "TEST-LAYER-001",
    name: "Illustrative QA fixture — not an official Balai Gadang dataset",
    theme: "Land cover",
    format: "GeoTIFF",
    geometry: "Raster",
    crs: "EPSG:32747",
    extent: "Illustrative test extent only",
    source: "Automated test fixture",
    acquired: "2021",
    version: "test-1",
    license: "Public",
    validation: "Unreviewed"
  }]
};
function run(name, payload, expectedCode) {
  const file = path.join(dir, name + ".json");
  fs.writeFileSync(file, JSON.stringify(payload));
  const result = spawnSync(process.execPath, [validator, file], { encoding: "utf8" });
  if (result.status !== expectedCode) {
    console.error("FAIL", name, "expected exit", expectedCode, "got", result.status);
    console.error(result.stdout, result.stderr);
    process.exitCode = 1;
  } else {
    console.log("PASS", name, "exit", expectedCode);
  }
}
run("valid-metadata", valid, 0);
run("invalid-epsg", {layers:[{...valid.layers[0],crs:"EPSG:ABC"}]}, 1);
run("duplicate-id", {layers:[valid.layers[0],{...valid.layers[0],name:"Second fixture"}]}, 1);
run("missing-required-field", {layers:[{...valid.layers[0],source:""}]}, 1);
fs.rmSync(dir, { recursive: true, force: true });
if (process.exitCode) process.exit(process.exitCode);
console.log("Spatial catalogue validator tests passed.");
