const url = process.argv[2];
const text = await (await fetch(url)).text();
const rows = text
  .split(/\r?\n/)
  .map((l) => l.trim())
  .filter((l) => l.length > 0 && !l.startsWith("#"))
  .map((l) => l.split("=")[0].trim())
  .sort()
  .map((k) => `${k},${process.env[k] ? "set" : "missing"}`);
console.log(["key,status", ...rows].join("\n"));