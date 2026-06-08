import { Tone } from "@/lib/types";

const toneStyles: Record<Tone, { body: string; label: string }> = {
  noir: { body: "#1a1815", label: "#f4f1ea" },
  blush: { body: "#e6c4cb", label: "#3a2d30" },
  sand: { body: "#d2cabb", label: "#3a352c" },
};

export default function Bottle({
  tone,
  number = "No.1",
  size = "md",
}: {
  tone: Tone;
  number?: string;
  size?: "sm" | "md" | "lg";
}) {
  const dims =
    size === "lg"
      ? { w: 200, h: 250, cap: 60 }
      : size === "sm"
        ? { w: 96, h: 120, cap: 30 }
        : { w: 150, h: 188, cap: 46 };
  const { body, label } = toneStyles[tone];

  return (
    <div
      className="relative flex flex-col items-center justify-end"
      style={{ width: dims.w, height: dims.h + dims.cap }}
      aria-hidden
    >
      {/* Cap */}
      <div
        style={{
          width: dims.cap * 1.15,
          height: dims.cap,
          background: "linear-gradient(160deg,#33302b,#0e0d0b)",
          borderRadius: 4,
          marginBottom: -2,
          boxShadow: "0 6px 14px rgba(0,0,0,0.25)",
        }}
      />
      {/* Body */}
      <div
        className="relative flex flex-col items-center justify-center"
        style={{
          width: dims.w,
          height: dims.h,
          background: body,
          borderRadius: 8,
          boxShadow:
            "inset 0 2px 6px rgba(255,255,255,0.18), inset 0 -10px 24px rgba(0,0,0,0.22), 0 24px 40px rgba(0,0,0,0.16)",
        }}
      >
        {/* Glass highlight */}
        <div
          className="absolute inset-y-2 left-2 rounded"
          style={{
            width: "22%",
            background:
              "linear-gradient(105deg, rgba(255,255,255,0.28), transparent)",
          }}
        />
        <span
          className="font-display leading-none"
          style={{ color: label, fontSize: dims.w * 0.16 }}
        >
          SW1
        </span>
        <span
          className="font-display leading-none"
          style={{ color: label, fontSize: dims.w * 0.16, marginTop: 2 }}
        >
          &amp; Co.
        </span>
        <span
          className="label mt-2"
          style={{ color: label, opacity: 0.75, fontSize: dims.w * 0.055 }}
        >
          {number}
        </span>
      </div>
    </div>
  );
}
