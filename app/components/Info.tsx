"use client";

interface InfoItemProps {
  label: string;
  value: string;
  isPhone?: boolean;
}

function InfoItem({ label, value, isPhone }: InfoItemProps) {
  return (
    <div className="flex flex-col gap-1">
      <span
        className="text-[10px] tracking-[0.3em] text-kin/60 uppercase"
        style={{ fontFamily: "var(--font-gothic)" }}
      >
        {label}
      </span>
      {isPhone ? (
        <a
          href={`tel:${value.replace(/-/g, "")}`}
          className="text-sm md:text-base text-shiro/80 hover:text-kin transition-colors"
        >
          {value}
        </a>
      ) : (
        <span className="text-sm md:text-base text-shiro/80">{value}</span>
      )}
    </div>
  );
}

export default function Info() {
  return (
    <section id="info" className="relative py-28 md:py-40">
      <div className="max-w-4xl mx-auto px-6">
        {/* Section header */}
        <div className="reveal text-center mb-16">
          <p
            className="text-[10px] tracking-[0.6em] text-kin/70 mb-4"
            style={{ fontFamily: "var(--font-mincho)" }}
          >
            店舗情報
          </p>
          <div className="gold-divider" />
        </div>

        <div className="grid md:grid-cols-2 gap-16 md:gap-20">
          {/* Left: Store info */}
          <div className="reveal space-y-10">
            <div>
              <h3
                className="text-3xl md:text-4xl font-bold text-shiro mb-2"
                style={{
                  fontFamily: "var(--font-mincho)",
                  letterSpacing: "0.1em",
                }}
              >
                黒尊
              </h3>
              <p
                className="text-xs tracking-[0.4em] text-shiro-dim/50"
                style={{ fontFamily: "var(--font-mincho)" }}
              >
                KUROSON
              </p>
            </div>

            <div className="space-y-6">
              <InfoItem label="所在地" value="高知県高知市本町3-4-13" />
              <InfoItem label="電話" value="088-873-2624" isPhone />
              <InfoItem label="営業時間" value="月・火・金・土 17:00〜21:00" />
              <InfoItem label="定休日" value="水曜・木曜・日曜・祝日" />
              <InfoItem label="席数" value="30席" />
              <InfoItem label="最寄駅" value="大橋通駅より徒歩1分" />
              <InfoItem label="お支払い" value="現金のみ" />
              <InfoItem label="駐車場" value="なし（近隣コインパーキングをご利用ください）" />
            </div>

            <div className="pt-6">
              <a
                href="tel:0888732624"
                className="inline-flex items-center gap-3 px-8 py-4 border border-kin/40 text-kin hover:bg-kin/10 transition-all duration-300 cursor-pointer"
                style={{ fontFamily: "var(--font-mincho)" }}
              >
                <span className="text-sm tracking-[0.15em]">ご予約・お問い合わせ</span>
                <span className="text-base tracking-wider">088-873-2624</span>
              </a>
            </div>

            <div className="pt-4 space-y-2 text-xs text-shiro/30">
              <p>※お子様のご入店はお断りしております</p>
              <p>※全席禁煙</p>
              <p>※完全予約制</p>
            </div>
          </div>

          {/* Right: Google Maps */}
          <div className="reveal reveal-delay-2">
            <div className="relative aspect-square md:aspect-[4/5] overflow-hidden border border-kin/10">
              <iframe
                src="https://maps.google.com/maps?q=高知県高知市本町3-4-13&t=&z=17&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="黒尊 アクセスマップ"
              />
            </div>
            <p className="text-xs text-shiro/30 mt-3 text-center">
              大橋通駅より徒歩1分
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
