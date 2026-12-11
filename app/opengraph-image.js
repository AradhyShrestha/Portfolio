import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Aradhy Shrestha - Full-Stack Web Developer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background:
            "linear-gradient(135deg, #050509 0%, #12102a 55%, #5227FF 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 34,
            letterSpacing: 6,
            color: "#c7baff",
            marginBottom: 24,
          }}
        >
          ARADHY SHRESTHA
        </div>
        <div
          style={{
            fontSize: 82,
            lineHeight: 1,
            fontWeight: 700,
            maxWidth: 950,
          }}
        >
          Full-Stack Web Developer
        </div>
        <div
          style={{
            fontSize: 34,
            color: "#d2ceea",
            marginTop: 32,
          }}
        >
          React · Next.js · Node.js · AI Projects
        </div>
      </div>
    ),
    size
  );
}
