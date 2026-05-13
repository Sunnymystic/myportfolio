import Anthropic from "@anthropic-ai/sdk";
import { DIGITAL_TWIN_SYSTEM_PROMPT } from "@/lib/digitalTwinPrompt";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type ClientMessage = {
  role: "user" | "assistant";
  content: string;
};

const MAX_HISTORY = 24;
const MAX_USER_MSG_CHARS = 2000;

export async function POST(req: Request) {
  const authToken = process.env.ANTHROPIC_AUTH_TOKEN;
  const apiKey = process.env.ANTHROPIC_API_KEY;
  const baseURL = process.env.ANTHROPIC_BASE_URL;

  if (!authToken && !apiKey) {
    return new Response(
      JSON.stringify({
        error:
          "Missing ANTHROPIC_AUTH_TOKEN or ANTHROPIC_API_KEY. Add it to .env.local and restart the dev server.",
      }),
      { status: 500, headers: { "Content-Type": "application/json" } },
    );
  }

  let body: { messages?: ClientMessage[] };
  try {
    body = await req.json();
  } catch {
    return new Response(JSON.stringify({ error: "Invalid JSON" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const messages = (body.messages ?? []).slice(-MAX_HISTORY);

  const sanitized: Anthropic.MessageParam[] = [];
  for (const m of messages) {
    if (m.role !== "user" && m.role !== "assistant") continue;
    const text = String(m.content ?? "").slice(0, MAX_USER_MSG_CHARS).trim();
    if (!text) continue;
    sanitized.push({ role: m.role, content: text });
  }

  if (sanitized.length === 0 || sanitized[sanitized.length - 1].role !== "user") {
    return new Response(
      JSON.stringify({ error: "Last message must be from the user." }),
      { status: 400, headers: { "Content-Type": "application/json" } },
    );
  }

  const client = new Anthropic({
    ...(baseURL ? { baseURL } : {}),
    ...(authToken ? { authToken } : {}),
    ...(apiKey ? { apiKey } : {}),
  });

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      try {
        const apiStream = client.messages.stream({
          model: "claude-opus-4-7",
          max_tokens: 1024,
          system: [
            {
              type: "text",
              text: DIGITAL_TWIN_SYSTEM_PROMPT,
              cache_control: { type: "ephemeral" },
            },
          ],
          messages: sanitized,
        });

        for await (const event of apiStream) {
          if (
            event.type === "content_block_delta" &&
            event.delta.type === "text_delta"
          ) {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
        controller.close();
      } catch (err) {
        const msg =
          err instanceof Anthropic.APIError
            ? `[error: ${err.status ?? ""} ${err.message}]`
            : `[error: ${err instanceof Error ? err.message : "unknown"}]`;
        controller.enqueue(encoder.encode(msg));
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Accel-Buffering": "no",
    },
  });
}
