/**
 * Optional Edge proxy. The frontend lib/api.streamChat() hits the FastAPI
 * backend directly by default — this route exists so you can also choose to
 * route everything through Vercel (e.g. for IP allowlisting).
 *
 * To use: set NEXT_PUBLIC_API_URL=/api in .env.local.
 */
import { NextRequest } from "next/server";

export const runtime = "edge";

export async function POST(req: NextRequest) {
  const backend = process.env.BACKEND_URL ?? "http://localhost:8000";
  try {
    const upstream = await fetch(`${backend}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: await req.text(),
    });
    return new Response(upstream.body, {
      status: upstream.status,
      headers: { "Content-Type": "text/event-stream; charset=utf-8" },
    });
  } catch {
    return new Response(
      "Backend unavailable. Start `uvicorn app.main:app --reload` in /backend.",
      { status: 503 },
    );
  }
}
