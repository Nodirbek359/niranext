// lib/commands/quiz/quizEngine.ts
import { supabase } from '@/lib/supabase';

export async function getUserProgress(chatId: number) {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('chat_id', chatId)
    .single();

  if (error || !data) {
    // Agar foydalanuvchi birinchi marta kirsa, bazaga qo'shamiz
    await supabase.from('users').insert([{ chat_id: chatId, level: 'beginner', current_question_index: 0 }]);
    return { level: 'beginner', current_question_index: 0 };
  }
  
  return data;
}

export async function updateProgress(chatId: number, nextIndex: number) {
  await supabase
    .from('users')
    .update({ current_question_index: nextIndex })
    .eq('chat_id', chatId);
}