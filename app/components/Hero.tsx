"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0" style={{ animation: "slow-zoom 8s ease forwards" }}>
        <Image
          src="https://images.unsplash.com/photo-1553621042-f6e147245754?w=1920&h=1080&fit=crop&q=80"
          alt="イメージ写真"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-kuro/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-kuro via-transparent to-kuro/40" />
      </div>

      {/* Content */}
      <div
        className="relative z-10 text-center px-6"
        style={{ animation: "hero-fade-in 1.2s ease 2.2s forwards", opacity: 0 }}
      >
        <div className="gold-divider mb-8" />
        <p
          className="text-xs tracking-[0.5em] text-kin mb-6"
          style={{ fontFamily: "var(--font-mincho)" }}
        >
          高知・本町
        </p>
        <h1
          className="text-5xl md:text-7xl lg:text-8xl font-bold text-shiro mb-6"
          style={{
            fontFamily: "var(--font-mincho)",
            letterSpacing: "0.15em",
          }}
        >
          黒尊
        </h1>
        <p
          className="text-xs tracking-[0.4em] text-shiro-dim mb-10"
          style={{ fontFamily: "var(--font-mincho)" }}
        >
          KUROSON
        </p>
        <p
          className="text-sm md:text-base tracking-[0.15em] text-shiro/80 leading-relaxed"
          style={{ fontFamily: "var(--font-mincho)" }}
        >
          土佐の恵みを、大将の手で。
        </p>
        <div className="gold-divider mt-10" />
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        style={{ animation: "hero-fade-in 1s ease 3s forwards", opacity: 0 }}
      >
        <span
          className="text-[10px] tracking-[0.3em] text-shiro-dim"
          style={{ fontFamily: "var(--font-gothic)" }}
        >
          SCROLL
        </span>
        <div className="w-px h-8 bg-gradient-to-b from-kin to-transparent" />
      </div>
    </section>
  );
}
