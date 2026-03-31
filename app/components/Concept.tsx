"use client";

import Image from "next/image";

export default function Concept() {
  return (
    <section id="concept" className="relative py-28 md:py-40">
      <div className="max-w-4xl mx-auto px-6">
        {/* Section header */}
        <div className="reveal text-center mb-16">
          <p
            className="text-[10px] tracking-[0.6em] text-kin/70 mb-4"
            style={{ fontFamily: "var(--font-mincho)" }}
          >
            こだわり
          </p>
          <div className="gold-divider" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Image */}
          <div className="reveal relative aspect-[4/5] overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1580822184713-fc5400e7fe10?w=800&h=1000&fit=crop&q=80"
              alt="イメージ写真"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 border border-kin/10" />
          </div>

          {/* Text */}
          <div className="reveal reveal-delay-1 space-y-8">
            <h2
              className="text-2xl md:text-3xl font-medium text-shiro leading-relaxed"
              style={{
                fontFamily: "var(--font-mincho)",
                letterSpacing: "0.08em",
              }}
            >
              おまかせで愉しむ
              <br />
              土佐の真髄
            </h2>

            <div className="space-y-5 text-sm md:text-base text-shiro/70 leading-[1.9]">
              <p>
                黒尊は、メニュー表を持たない店。
                その日の最良の素材を、大将が目利きし、
                一品一品おまかせのコースとして仕立てます。
              </p>
              <p>
                名物のカツオの塩タタキは、藁焼きの香ばしさと
                絶妙な火入れが織りなす、高知でしか味わえない逸品。
                刺身、煮付け、天ぷら、そして〆の寿司まで、
                土佐の四季を一皿に映します。
              </p>
              <p>
                食べログ百名店にも選出された、
                地元で愛され続ける予約困難店です。
              </p>
            </div>

            <div className="gold-divider-wide !mx-0 !ml-0" style={{ margin: 0 }} />
          </div>
        </div>
      </div>
    </section>
  );
}
