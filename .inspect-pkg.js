const p = require("./package.json");
const keys = ["name", "version", "license", "dependencies", "devDependencies", "files", "publishConfig", "scripts", "exports", "main", "types", "engines"];
const out = {};
for (const k of keys) out[k] = p[k] === undefined ? "(ausente)" : p[k];
console.log(JSON.stringify(out, null, 1));
