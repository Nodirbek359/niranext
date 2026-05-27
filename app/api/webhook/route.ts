import { NextResponse } from 'next/server';
import { sendMessage } from '@/lib/telegram';
import { registerOrGetUser } from '@/lib/db';

export async function POST(req: Request) {
  const body = await req.json();
  const chatId = body.message?.chat.id;
  const text = body.message?.text;

  if (chatId) {
    // Har safar foydalanuvchini bazadan tekshiramiz/ro'yxatdan o'tkazamiz
    const user = await registerOrGetUser(chatId);
    
    if (text === '/start') {
      await sendMessage(chatId, `Salom! Sizning joriy darajangiz: ${user.level}. Testni boshlash uchun /test deb yozing.`);
    }
  }

  return NextResponse.json({ success: true });
}