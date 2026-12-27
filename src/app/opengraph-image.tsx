import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

// The picture shown when the website link is shared. Next.js adds the meta tags by itself.
export const alt = "Ashishya Barik | Sr. Software Engineer & Full-Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(path.join(process.cwd(), "public", "images", "ab-logo.png"));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0b1115",
          backgroundImage: "linear-gradient(125deg, #0d1115 0%, #0a1418 52%, #0b4f5c 100%)",
          color: "#ffffff",
        }}
      >
        {/* the logo keeps its own proportions */}
        <img src={`data:image/png;base64,${logo.toString("base64")}`} alt="" height={220} />
        <div style={{ display: "flex", marginTop: 40, fontSize: 64 }}>Ashishya Barik</div>
        <div style={{ display: "flex", marginTop: 16, fontSize: 32, color: "#22d3ee" }}>
          Sr. Software Engineer & Full-Stack Developer
        </div>
      </div>
    ),
    size,
  );
}