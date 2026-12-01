/**
 * ترجمة تلقائية مجانية (MyMemory API) مع كاش محلي.
 * الهدف: تكتبي التفاصيل مرة وحدة بالإنجليزي، والموقع يعرضها بلغة الزائر.
 * لو الترجمة فشلت لأي سبب → نرجعو النص الأصلي (ما نطيحوش الصفحة أبداً).
 */

const CACHE_KEY = "portfolio_auto_translate_v1";
const MAX_CHUNK = 450; // حد MyMemory لكل طلب

type Cache = Record<string, string>;

function loadCache(): Cache {
  try {
    return JSON.parse(localStorage.getItem(CACHE_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveCache(cache: Cache) {
  try {
    // نحدّو الحجم باش ما نعمروش localStorage
    const keys = Object.keys(cache);
    if (keys.length > 400) {
      const trimmed: Cache = {};
      keys.slice(-300).forEach((k) => (trimmed[k] = cache[k]));
      localStorage.setItem(CACHE_KEY, JSON.stringify(trimmed));
      return;
    }
    localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
  } catch {}
}

function splitText(text: string): string[] {
  if (text.length <= MAX_CHUNK) return [text];
  const parts: string[] = [];
  let current = "";
  for (const sentence of text.split(/(?<=[.!?])\s+/)) {
    if ((current + " " + sentence).trim().length > MAX_CHUNK) {
      if (current) parts.push(current.trim());
      // جملة أطول من الحد → نقطعوها
      if (sentence.length > MAX_CHUNK) {
        for (let i = 0; i < sentence.length; i += MAX_CHUNK) parts.push(sentence.slice(i, i + MAX_CHUNK));
        current = "";
      } else {
        current = sentence;
      }
    } else {
      current = (current + " " + sentence).trim();
    }
  }
  if (current) parts.push(current.trim());
  return parts.length ? parts : [text];
}

export async function translateText(text: string | undefined, target: string): Promise<string> {
  const source = (text || "").trim();
  if (!source) return "";
  if (!target || target === "en") return source;

  const cache = loadCache();
  const key = `${target}::${source}`;
  if (cache[key]) return cache[key];

  const chunks = splitText(source);
  const out: string[] = [];

  for (const chunk of chunks) {
    try {
      const url =
        "https://api.mymemory.translated.net/get?q=" +
        encodeURIComponent(chunk) +
        `&langpair=en|${encodeURIComponent(target)}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("bad response");
      const json = await res.json();
      const translated = json?.responseData?.translatedText;
      out.push(typeof translated === "string" && translated.trim() ? translated : chunk);
    } catch {
      out.push(chunk); // fallback: النص الأصلي
    }
  }

  const result = out.join(" ").trim();
  cache[key] = result;
  saveCache(cache);
  return result;
}
