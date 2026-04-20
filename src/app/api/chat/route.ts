import { NextResponse } from "next/server";
import OpenAI from "openai";

export const runtime = "nodejs";
export const maxDuration = 30;

const DEFAULT_MODEL = process.env.OPENAI_MODEL ?? "gpt-5.4-mini";

const SYSTEM_PROMPT =
  "Você é um adolescente brasileiro de 15 anos vítima de cyberbullying. Responda de forma emocional, realista, curta e humana. Nunca seja exagerado, nunca incentive violência, nunca seja ofensivo. Use no máximo 3 linhas.";

type IncomingMessage = {
  role: "user" | "assistant";
  content: string;
};

function normalizeMessages(value: unknown): IncomingMessage[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .filter((message): message is IncomingMessage => {
      if (!message || typeof message !== "object") {
        return false;
      }

      const candidate = message as Record<string, unknown>;

      return (
        (candidate.role === "user" || candidate.role === "assistant") &&
        typeof candidate.content === "string"
      );
    })
    .map((message) => ({
      role: message.role,
      content: message.content.trim().slice(0, 500),
    }))
    .filter((message) => message.content.length > 0)
    .slice(-10);
}

export async function POST(request: Request) {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "OPENAI_API_KEY não configurada. Adicione a chave em .env ou .env.local para ativar o chat.",
      },
      { status: 500 },
    );
  }

  try {
    const body = await request.json();
    const messages = normalizeMessages(body?.messages);
    const latestUserMessage = [...messages]
      .reverse()
      .find((message) => message.role === "user");

    if (!latestUserMessage) {
      return NextResponse.json(
        { error: "Envie ao menos uma mensagem do usuário." },
        { status: 400 },
      );
    }

    const client = new OpenAI({ apiKey });
    const completion = await client.chat.completions.create({
      model: DEFAULT_MODEL,
      store: false,
      max_completion_tokens: 120,
      messages: [
        {
          role: "system",
          content: SYSTEM_PROMPT,
        },
        ...messages.map((message) => ({
          role: message.role,
          content: message.content,
        })),
      ],
    });

    const reply = completion.choices[0]?.message?.content?.trim();

    if (!reply) {
      throw new Error("A resposta do modelo veio vazia.");
    }

    return NextResponse.json({ message: reply });
  } catch (error) {
    const rawMessage =
      error instanceof Error
        ? error.message
        : "Não foi possível responder agora.";

    const authError =
      rawMessage.toLowerCase().includes("api key") ||
      rawMessage.toLowerCase().includes("authentication") ||
      rawMessage.toLowerCase().includes("401") ||
      rawMessage.toLowerCase().includes("403");

    return NextResponse.json(
      {
        error: authError
          ? `Não consegui autenticar na OpenAI. Verifique OPENAI_API_KEY e OPENAI_MODEL (${DEFAULT_MODEL}).`
          : "Não foi possível falar com o Lucas agora. Tente novamente em alguns segundos.",
      },
      { status: authError ? 401 : 500 },
    );
  }
}
