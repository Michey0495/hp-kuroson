const SHOP_INFO = {
  name: "黒尊",
  name_reading: "くろそん",
  name_romaji: "KUROSON",
  genre: "居酒屋・郷土料理・海鮮",
  address: "高知県高知市本町3-4-13",
  phone: "088-873-2624",
  hours: "月・火・金・土 17:00〜21:00",
  closed_days: "水曜・木曜・日曜・祝日",
  price_range: "¥5,000〜¥9,999",
  seats: 30,
  access: "大橋通駅より徒歩1分",
  payment: "現金のみ",
  parking: "なし",
  smoking: "全席禁煙",
  children: "不可",
  reservation: "完全予約制",
  features: [
    "メニュー表なし、大将おまかせのコース制",
    "カツオの塩タタキが名物",
    "食べログ百名店選出",
  ],
  website: "https://hp-kuroson.vercel.app",
};

export async function GET() {
  return Response.json({
    jsonrpc: "2.0",
    result: {
      protocolVersion: "2024-11-05",
      serverInfo: { name: "kuroson-hp", version: "1.0.0" },
      capabilities: { tools: {} },
    },
  });
}

export async function POST(request: Request) {
  const body = await request.json();
  const { method, id } = body;

  if (method === "initialize") {
    return Response.json({
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion: "2024-11-05",
        serverInfo: { name: "kuroson-hp", version: "1.0.0" },
        capabilities: { tools: {} },
      },
    });
  }

  if (method === "tools/list") {
    return Response.json({
      jsonrpc: "2.0",
      id,
      result: {
        tools: [
          {
            name: "get_shop_info",
            description: "黒尊の店舗情報を取得します",
            inputSchema: { type: "object", properties: {} },
          },
        ],
      },
    });
  }

  if (method === "tools/call") {
    return Response.json({
      jsonrpc: "2.0",
      id,
      result: {
        content: [{ type: "text", text: JSON.stringify(SHOP_INFO, null, 2) }],
      },
    });
  }

  return Response.json(
    { jsonrpc: "2.0", id, error: { code: -32601, message: "Method not found" } },
    { status: 400 }
  );
}
