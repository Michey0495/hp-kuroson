export function GET() {
  const agentCard = {
    name: "黒尊 HP",
    description: "高知市本町の郷土料理・居酒屋「黒尊」の店舗情報を提供するエージェント",
    url: "https://hp-kuroson.vercel.app",
    version: "1.0.0",
    capabilities: {
      mcp: {
        url: "https://hp-kuroson.vercel.app/api/mcp",
      },
    },
    provider: {
      organization: "EZOAI",
      url: "https://ezoai.jp",
    },
  };

  return Response.json(agentCard);
}
