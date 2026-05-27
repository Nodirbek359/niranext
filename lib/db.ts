import { supabase } from './supabase';

export async function registerOrGetUser(chatId: number) {
  // Avval foydalanuvchini qidiramiz
  const { data: user } = await supabase
    .from('users')
    .select('*')
    .eq('chat_id', chatId)
    .single();

  if (!user) {
    // Agar yo'q bo'lsa, bazaga qo'shamiz
    const { data, error } = await supabase
      .from('users')
      .insert([{ chat_id: chatId, level: 'beginner', current_question_index: 0, score: 0 }])
      .select()
      .single();
    
    return data;
  }
  
  return user; // Bazada bo'lsa, ma'lumotni qaytaramiz
}