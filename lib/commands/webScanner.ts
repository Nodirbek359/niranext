export async function webScanner(chatId: number, url: string) {
  const apiKey = process.env.VIRUSTOTAL_API_KEY;
  
  // URL ni VirusTotal talab qilgan formatga o'tkazish (URL-safe base64)
  const encodedUrl = Buffer.from(url).toString('base64').replace(/=/g, '');

  const response = await fetch(`https://www.virustotal.com/api/v3/urls/${encodedUrl}`, {
    method: 'GET',
    headers: { 'x-apikey': apiKey! }
  });

  const data = await response.json();

  if (data.error) {
    return "Xatolik: Ushbu URL tekshirilmadi.";
  }

  const stats = data.data.attributes.last_analysis_stats;
  const total = stats.harmless + stats.malicious + stats.suspicious;
  
  // Natijani formatlash
  return `🔍 *Tekshiruv natijasi:*
  ✅ Xavfsiz: ${stats.harmless}
  ⚠️ Gumonli: ${stats.suspicious}
  🚫 Zararli: ${stats.malicious}
  
  Jami dvigatellar: ${total}`;
}