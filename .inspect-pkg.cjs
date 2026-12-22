const fs = require("fs");
const p = JSON.parse(fs.readFileSync("./package.json", "utf8"));
const keys = ["name", "version", "license", "dependencies", "devDependencies", "files", "publishConfig", "scripts", "exports", "main", "types", "engines", "repository"];
const out = {};
for (const k of keys) out[k] = p[k] === undefined ? "(ausente)" : p[k];
console.log(JSON.stringify(out, null, 1));
