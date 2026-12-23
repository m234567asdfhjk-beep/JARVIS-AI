# JARVIS AI Server

این سرور، درخواست‌های اپ اندروید را به OpenAI Responses API می‌فرستد.
کلید API فقط باید در متغیر محیطی سرور باشد؛ هرگز آن را در GitHub یا APK قرار ندهید.

## Render settings
- Runtime: Node
- Build command: `npm install`
- Start command: `npm start`
- Environment variables:
  - `OPENAI_API_KEY` = کلید API شما (در داشبورد Render وارد شود، نه در فایل‌ها)
  - `OPENAI_MODEL` = `gpt-5.5` (در صورت نبود دسترسی به این مدل، نام مدل در دسترس حساب API را تنظیم کنید)

پس از Deploy:
- `https://YOUR-SERVICE.onrender.com/health`
- POST `https://YOUR-SERVICE.onrender.com/api/chat`
  JSON body: `{"message":"سلام جارویس"}`

## Important
این سرور فقط پاسخ متنی هوش مصنوعی را فراهم می‌کند. اپ اندروید باید درخواست POST را به آدرس `/api/chat` بفرستد و مقدار `reply` را با TextToSpeech بخواند. برای استفاده واقعی، محدودسازی درخواست و احراز هویت برنامه نیز اضافه کنید.
