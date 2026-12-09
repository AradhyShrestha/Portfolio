const fs = require("node:fs");
const path = require("node:path");

const outputDirectory = path.join(process.cwd(), "out");

if (!fs.existsSync(outputDirectory)) {
  throw new Error(`Static export directory not found: ${outputDirectory}`);
}

function stripRuntimeScripts(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const entryPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      stripRuntimeScripts(entryPath);
      continue;
    }

    if (!entry.isFile() || !entry.name.endsWith(".html")) continue;

    const html = fs.readFileSync(entryPath, "utf8");
    const withoutRuntimeScripts = html
      .replace(
        /<script\b([^>]*)>[\s\S]*?<\/script>/gi,
        (script, attributes) =>
          /\btype\s*=\s*["']application\/ld\+json["']/i.test(attributes)
            ? script
            : ""
      )
      .replace(
        /<link\b(?=[^>]*\brel=["']preload["'])(?=[^>]*\bas=["']script["'])[^>]*>/gi,
        ""
      );

    fs.writeFileSync(entryPath, withoutRuntimeScripts);
  }
}

stripRuntimeScripts(outputDirectory);
