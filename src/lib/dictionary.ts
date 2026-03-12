// src/lib/dictionary.ts
export interface DictResult {
  word: string;
  phonetic: string;
  definition: string;
  example: string;
  translation: string; // 英文释义的中文翻译
  wordTranslation: string; // 单词本身的中文翻译
}

async function translateToChinese(text: string): Promise<string> {
  try {
    const res = await fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|zh-CN`
    );

    if (!res.ok) {
      console.error('翻译 API 请求失败：', res.status, res.statusText);
      return '';
    }

    const data = await res.json();
    return data.responseData?.translatedText || '';
  } catch (err) {
    console.error('翻译异常：', err);
    return '';
  }
}

export async function lookupWord(word: string): Promise<DictResult | null> {
  const rawWord = word.trim().toLowerCase();
  if (!rawWord) return null;

  try {
    const res = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${rawWord}`
    );

    if (!res.ok) {
      console.error('词典 API 请求失败：', res.status, res.statusText);
      return null;
    }

    const data = await res.json();

    // 简单取第一个释义，你可以自己扩展为多个
    const entry = data[0];
    const phonetic = entry.phonetics?.[0]?.text || '';
    const meaning = entry.meanings?.[0];
    const definition = meaning?.definitions?.[0]?.definition || '';
    const example = meaning?.definitions?.[0]?.example || '（暂无例句）';

    // 获取中文翻译
    const translation = await translateToChinese(definition);
    // 获取单词本身的中文翻译
    const wordTranslation = await translateToChinese(rawWord);

    return {
      word: rawWord,
      phonetic,
      definition,
      example,
      translation,
      wordTranslation,
    };
  } catch (err) {
    console.error('查词典异常：', err);
    return null;
  }
}
