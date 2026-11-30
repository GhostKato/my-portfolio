import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().max(100).optional(),
  email: z.string().email(),
  message: z.string().min(3).max(2000),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    }

    const { name, email, message } = parsed.data;
    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (token && chatId) {
      const text = [
        "📩 <b>Новое сообщение с портфолио</b>",
        `👤 <b>Имя:</b> ${name || "Не указано"}`,
        `📧 <b>Email:</b> ${email}`,
        `💬 <b>Сообщение:</b>\n${message}`,
      ].join("\n");

      const telegramUrl = [
        "https://api.",
        "telegram.org/bot",
        token,
        "/sendMessage",
      ].join("");
      await fetch(telegramUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text,
          parse_mode: "HTML",
        }),
      });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
