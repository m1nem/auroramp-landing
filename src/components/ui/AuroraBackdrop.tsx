"use client";

import { m } from "framer-motion";

export function AuroraBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <m.div
        className="aurora-blob"
        style={{
          width: "58vw",
          height: "58vw",
          minWidth: 420,
          minHeight: 420,
          top: "-24vw",
          left: "-12vw",
          background:
            "radial-gradient(circle at center, var(--aurora-1), transparent 66%)",
        }}
        animate={{ x: [0, 46, -18, 0], y: [0, 28, -16, 0], scale: [1, 1.08, 0.96, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <m.div
        className="aurora-blob"
        style={{
          width: "52vw",
          height: "52vw",
          minWidth: 380,
          minHeight: 380,
          top: "18vh",
          right: "-18vw",
          background:
            "radial-gradient(circle at center, var(--aurora-2), transparent 68%)",
        }}
        animate={{ x: [0, -54, 22, 0], y: [0, -22, 30, 0], scale: [1, 0.94, 1.06, 1] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />
      <m.div
        className="aurora-blob"
        style={{
          width: "46vw",
          height: "46vw",
          minWidth: 320,
          minHeight: 320,
          bottom: "-18vw",
          left: "24vw",
          background:
            "radial-gradient(circle at center, var(--aurora-3), transparent 68%)",
        }}
        animate={{ x: [0, 34, -30, 0], y: [0, -18, 14, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, var(--bg) 92%)",
          opacity: 0.62,
        }}
      />
    </div>
  );
}
