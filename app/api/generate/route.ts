import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
function getClient() { return new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: "https://api.deepseek.com/v1" }); }
const PROMPT = `You are an expert restaurant consultant and startup advisor. Create a comprehensive restaurant business plan and concept pitch for the following restaurant.

Restaurant Name: {name}
Concept/Vision: {concept}
Restaurant Type: {type}
Cuisine: {cuisine}
Startup Budget: {budget}

Please provide a detailed, investor-ready business plan including:
1. Executive Summary (concept, vision, mission)
2. Market Analysis & Target Demographic
3. Competitive Positioning & USP
4. Menu Concept & Pricing Strategy
5. Location Requirements & Site Selection Criteria
6. Financial Projections (Year 1-3: revenue, COGS, staffing costs, profitability)
7. Marketing & Launch Strategy
8. Operational Plan (hours, staffing, suppliers)
9. Risk Assessment & Mitigation
10. Funding Request (if applicable)

Format with clear headers. Be specific with numbers and strategy.`;
export async function POST(req: NextRequest) {
  try { if (!process.env.OPENAI_API_KEY) return NextResponse.json({ error: "OPENAI_API_KEY not configured" }, { status: 500 });
    const { name, concept, type, cuisine, budget } = await req.json();
    if (!name?.trim()) return NextResponse.json({ error: "Restaurant name is required" }, { status: 400 });
    const prompt = PROMPT.replace("{name}", name).replace("{concept}", concept || "A unique dining concept").replace("{type}", type).replace("{cuisine}", cuisine).replace("{budget}", budget);
    const completion = await getClient().chat.completions.create({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], temperature: 0.7, max_tokens: 1500 });
    return NextResponse.json({ result: completion.choices[0]?.message?.content || "No content generated." });
  } catch (err: any) { return NextResponse.json({ error: err?.message || "Generation failed" }, { status: 500 }); }
}
