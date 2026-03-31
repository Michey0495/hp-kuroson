"use client";

export default function LoadingScreen() {
  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-kuro"
      style={{ animation: "loading-fade-out 0.6s ease 2s forwards" }}
    >
      <div
        className="h-px bg-kin mb-8"
        style={{ animation: "loading-brush 1.2s ease forwards" }}
      />
      <h1
        className="text-2xl md:text-3xl font-medium text-shiro tracking-[0.3em]"
        style={{
          fontFamily: "var(--font-mincho)",
          animation: "loading-text 1.4s ease 0.3s forwards",
          opacity: 0,
        }}
      >
        黒尊
      </h1>
      <p
        className="mt-4 text-xs tracking-[0.4em] text-shiro-dim"
        style={{
          fontFamily: "var(--font-mincho)",
          animation: "loading-text 1.4s ease 0.6s forwards",
          opacity: 0,
        }}
      >
        KUROSON
      </p>
    </div>
  );
}
