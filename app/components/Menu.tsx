"use client";

import Image from "next/image";

const DISHES = [
  {
    name: "カツオの塩タタキ",
    description: "藁焼きで仕上げる高知の代名詞。表面の香ばしさと中の鮮やかな赤身。",
    src: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&h=400&fit=crop&q=80",
  },
  {
    name: "お造り盛り合わせ",
    description: "その日の最良を大将が厳選。土佐の海が誇る旬の地魚を盛り合わせて。",
    src: "https://images.unsplash.com/photo-1534256958597-7fe685cbd745?w=600&h=400&fit=crop&q=80",
  },
  {
    name: "煮付け",
    description: "丁寧に引いた出汁と醤油で、素材の旨みを余すことなく。",
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=400&fit=crop&q=80",
  },
  {
    name: "天ぷら",
    description: "旬の野菜と海鮮を、軽い衣でさくりと揚げた一品。",
    src: "https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=600&h=400&fit=crop&q=80",
  },
  {
    name: "〆の寿司",
    description: "コースの最後を飾る、大将が握る土佐の寿司。",
    src: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=600&h=400&fit=crop&q=80",
  },
];

export default function Menu() {
  return (
    <section id="menu" className="relative py-28 md:py-40">
      {/* Subtle background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-sumi/30 to-transparent" />

      <div className="relative max-w-5xl mx-auto px-6">
        {/* Section header */}
        <div className="reveal text-center mb-6">
          <p
            className="text-[10px] tracking-[0.6em] text-kin/70 mb-4"
            style={{ fontFamily: "var(--font-mincho)" }}
          >
            お料理
          </p>
          <div className="gold-divider" />
        </div>

        <div className="reveal text-center mb-16">
          <p
            className="text-sm text-shiro/50 tracking-wide mt-6"
            style={{ fontFamily: "var(--font-mincho)" }}
          >
            おまかせコースのみ &mdash; ¥5,000〜¥9,999
          </p>
          <p className="text-xs text-shiro/30 mt-2">
            メニュー表はございません。その日の素材で大将がコースをお仕立ていたします。
          </p>
        </div>

        {/* Dish grid */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-10">
          {DISHES.map((dish, i) => (
            <div
              key={dish.name}
              className={`reveal reveal-delay-${(i % 4) + 1} group ${
                i === DISHES.length - 1 && DISHES.length % 2 !== 0
                  ? "md:col-span-2 md:max-w-[calc(50%-1.25rem)] md:mx-auto"
                  : ""
              }`}
            >
              <div className="relative aspect-[3/2] overflow-hidden mb-5">
                <Image
                  src={dish.src}
                  alt="イメージ写真"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-kuro/20 group-hover:bg-kuro/10 transition-colors duration-500" />
                <div className="absolute inset-0 border border-kin/5" />
              </div>
              <h3
                className="text-lg md:text-xl font-medium text-shiro mb-2"
                style={{
                  fontFamily: "var(--font-mincho)",
                  letterSpacing: "0.08em",
                }}
              >
                {dish.name}
              </h3>
              <p className="text-sm text-shiro/50 leading-relaxed">
                {dish.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
