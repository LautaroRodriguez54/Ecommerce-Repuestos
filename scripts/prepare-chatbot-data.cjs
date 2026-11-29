/* eslint-disable @typescript-eslint/no-require-imports -- Este script de compilación se ejecuta como CommonJS. */
const fs = require("node:fs");
const path = require("node:path");
const zlib = require("node:zlib");

for (const [filename, variable] of [
  ["chatbot-knowlege.json", "CHATBOT_KNOWLEDGE_GZIP_BASE64"],
  ["chatbot-products.json", "CHATBOT_PRODUCTS_GZIP_BASE64"],
]) {
  const target = path.join(process.cwd(), filename);
  if (fs.existsSync(target)) continue;
  const value = process.env[variable];
  if (!value) throw new Error(`Falta ${filename}; configurá ${variable} para generar el archivo durante el build.`);
  let content;
  try {
    content = zlib.gunzipSync(Buffer.from(value, "base64"), { maxOutputLength: 5_000_000 });
    JSON.parse(content.toString("utf8"));
  } catch {
    throw new Error(`${variable} no contiene un JSON comprimido válido.`);
  }
  fs.writeFileSync(target, content, { flag: "wx" });
}
