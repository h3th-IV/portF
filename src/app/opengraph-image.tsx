import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name}: backend, security & systems engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Generated at build time; used for link previews (LinkedIn, X, Slack, WhatsApp). */
export default async function OpengraphImage() {
  const avatar = await readFile(join(process.cwd(), "public", "avatar.png"));
  const avatarSrc = `data:image/png;base64,${avatar.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 64,
          padding: "0 80px",
          background: "#0a0c0e",
          color: "#dbe2e8",
        }}
      >
        <img
          src={avatarSrc}
          width={340}
          height={340}
          alt=""
          style={{ borderRadius: 12, border: "2px solid #2c353e", imageRendering: "pixelated" }}
        />
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ fontSize: 26, color: "#8fdc9a", display: "flex" }}>$ whoami</div>
          <div style={{ fontSize: 64, fontWeight: 700, marginTop: 18, lineHeight: 1.05, display: "flex" }}>
            {profile.name}
          </div>
          <div style={{ fontSize: 30, color: "#8b97a3", marginTop: 22, display: "flex" }}>
            Backend · Security · Systems
          </div>
          <div style={{ fontSize: 24, color: "#64808e", marginTop: 40, display: "flex" }}>
            {`@${profile.handle} · ${profile.location}`}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
