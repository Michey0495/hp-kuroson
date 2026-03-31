import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "黒尊 | 高知の郷土料理・おまかせの名店",
  description:
    "高知市本町、大橋通駅徒歩1分。大将おまかせのコース料理で味わう、カツオの塩タタキをはじめとする土佐の旬。食べログ百名店選出の予約困難店。",
  keywords: ["黒尊", "高知", "郷土料理", "居酒屋", "カツオ", "塩タタキ", "おまかせ", "百名店"],
  openGraph: {
    title: "黒尊 | 高知の郷土料理・おまかせの名店",
    description:
      "大将おまかせのコース料理で味わう、土佐の旬。食べログ百名店選出。",
    type: "website",
    locale: "ja_JP",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Zen+Old+Mincho:wght@400;500;600;700&family=Zen+Kaku+Gothic+New:wght@300;400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
