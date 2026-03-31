export default function Footer() {
  return (
    <footer className="relative py-16 border-t border-kin/10">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center space-y-6">
          <h3
            className="text-xl tracking-[0.2em] text-shiro font-medium"
            style={{ fontFamily: "var(--font-mincho)" }}
          >
            黒尊
          </h3>
          <p className="text-xs text-shiro/30 tracking-wide">
            高知県高知市本町3-4-13 | TEL{" "}
            <a
              href="tel:0888732624"
              className="hover:text-kin transition-colors"
            >
              088-873-2624
            </a>
          </p>

          <div className="gold-divider !mt-8" />

          <div className="pt-4 space-y-2">
            <p className="text-[10px] text-shiro/20">
              ※掲載写真はイメージです。実際の料理・店内とは異なります。
            </p>
            <p className="text-[10px] text-shiro/20">
              本サイトはEZOAIによるデモ制作です
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
