const express = require("express");
const OpenAI = require("openai");

const app = express();
app.use(express.json({ limit: "1mb" }));

app.get("/", (_req, res) => {
  res.type("text").send("JARVIS AI server is running.");
});

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "JARVIS AI" });
});

app.post("/api/chat", async (req, res) => {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({ error: "Server is missing OPENAI_API_KEY." });
    }

    const message = String(req.body?.message || "").trim();
    if (!message) return res.status(400).json({ error: "پیام خالی است." });
    if (message.length > 8000) {
      return res.status(413).json({ error: "پیام بیش از حد طولانی است." });
    }

    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-5.5",
      instructions:
        "تو JARVIS هستی؛ دستیار هوشمند، مؤدب و دقیق. به زبان فارسی روان پاسخ بده، مگر کاربر زبان دیگری بخواهد. پاسخ‌ها را روشن و کاربردی نگه دار. ادعا نکن که به گوشی یا برنامه‌های کاربر دسترسی داری مگر ابزار واقعی برای آن فراهم شده باشد.",
      input: message,
      max_output_tokens: 700
    });

    res.json({ reply: response.output_text || "متأسفانه پاسخی دریافت نشد." });
  } catch (err) {
    console.error("OpenAI request failed:", err?.message || err);
    res.status(500).json({
      error: "ارتباط با هوش مصنوعی ناموفق بود. تنظیمات سرور و اعتبار API را بررسی کن."
    });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, "0.0.0.0", () => {
  console.log(`JARVIS server listening on ${port}`);
});
