// lib/modules/webScanner.ts
import { sendMessage } from '../telegram';

export async function webScanner(chatId: number) {
  // Bu yerda o'z scanning logikangizni yozasiz
  await sendMessage(chatId, "🔍 Web Scanner ishga tushdi...");
}