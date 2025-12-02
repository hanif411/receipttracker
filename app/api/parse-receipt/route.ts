import { cleanJsonString } from "@/src/utils/parsejson";
import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { imageUrl } = await req.json();

    const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

    const img = await fetch(imageUrl);
    const imgBuffer = Buffer.from(await img.arrayBuffer());

    const result = await genAI.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          inlineData: {
            mimeType: "image/jpeg",
            data: imgBuffer.toString("base64"),
          },
        },
        {
          text: `
          You are a receipt parser. Extract:
          - merchant_name
          - date (YYYY-MM-DD)
          - total_amount (number)
          - categories (one of: "Food", "Transport", "Shopping", "Health", "Entertainment", "Bills", "Education", "Groceries", "Other")
          - items: array of objects [{name, price, quantity}]
          
          Rules:
          - Infer "category" based on merchant_name and product items.
          - category MUST be exactly one of the provided list.
          - If uncertain, choose "Other".
          - Return ONLY valid JSON. No explanation.`,
        },
      ],
    });

    const text = result.text;
    console.log(text);
    console.log(result);

    const clean = cleanJsonString(text);

    const parsed = JSON.parse(clean);

    return NextResponse.json(parsed);
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Parsing failed", detail: `${err}` },
      { status: 500 }
    );
  }
}
