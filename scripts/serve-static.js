const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const zlib = require("node:zlib");

const outputDirectory = path.resolve(process.cwd(), "out");
const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".webp": "image/webp",
  ".xml": "application/xml; charset=utf-8",
};

if (!fs.existsSync(outputDirectory)) {
  throw new Error(`Static export directory not found: ${outputDirectory}`);
}

const server = http.createServer((request, response) => {
  let pathname;

  try {
    pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
  } catch {
    response.writeHead(400).end("Bad request");
    return;
  }

  const requestedPath = pathname === "/" ? "/index.html" : pathname;
  const filePath = path.resolve(outputDirectory, `.${requestedPath}`);

  if (!filePath.startsWith(`${outputDirectory}${path.sep}`)) {
    response.writeHead(403).end("Forbidden");
    return;
  }

  fs.readFile(filePath, (error, file) => {
    if (error) {
      if (error.code === "ENOENT") {
        response.writeHead(404).end("Not found");
        return;
      }

      console.error("Failed to read static file:", error);
      response.writeHead(500).end("Internal server error");
      return;
    }

    const extension = path.extname(filePath);
    const contentType = contentTypes[extension] || "application/octet-stream";
    const compressible =
      contentType.startsWith("text/") ||
      contentType.startsWith("application/json") ||
      contentType.startsWith("application/xml") ||
      contentType.startsWith("application/manifest+json");
    const acceptsGzip =
      compressible &&
      request.headers["accept-encoding"]?.includes("gzip");
    const body = acceptsGzip ? zlib.gzipSync(file) : file;

    response.writeHead(200, {
      "Cache-Control":
        extension === ".html"
          ? "public, max-age=0, must-revalidate"
          : "public, max-age=31536000, immutable",
      "Content-Length": body.length,
      "Content-Type": contentType,
      ...(acceptsGzip
        ? { "Content-Encoding": "gzip", Vary: "Accept-Encoding" }
        : {}),
    });

    if (request.method === "HEAD") {
      response.end();
    } else {
      response.end(body);
    }
  });
});

const port = Number(process.env.PORT) || 3000;
server.listen(port, process.env.HOST || "0.0.0.0", () => {
  console.log(`Static portfolio server listening on port ${port}`);
});
