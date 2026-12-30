import { NextRequest, NextResponse } from "next/server";

const HINGLISH_PHRASE_MAP: [RegExp, string][] = [
  [/\btheek hai\b|\bthik hai\b/gi, "Sounds good"],
  [/\bhaan bilkul\b/gi, "Yes definitely"],
  [/\buske baad\b/gi, "after that"],
  [/\bisk[ea] baad\b/gi, "after this"],
  [/\baaj sham tak\b/gi, "by this evening"],
  [/\bkal subah\b/gi, "tomorrow morning"],
  [/\bkal tak\b/gi, "by tomorrow"],
  [/\babhi tak nahi diya\b/gi, "has not given yet"],
  [/\babhi tak nahi\b/gi, "not yet"],
  [/\babhi tak\b/gi, "so far"],
  [/\b([a-z0-9_]+)\s+kar rahe hain\b/gi, "are $1ing"],
  [/\b([a-z0-9_]+)\s+(?:kar dunga|kar doonga|karunga|karungi|karenge)\b/gi, "will $1"],
  [/\b([a-z0-9_]+)\s+(?:ho jayega)\b/gi, "will complete $1"],
  [/\b([a-z0-9_]+)\s+(?:ho gaya)\b/gi, "$1 is done"],
  [/\b([a-z0-9_]+)\s+pe\b/gi, "on $1"],
  [/\b([a-z0-9_]+)\s+mein\b/gi, "in $1"],
  [/\b([a-z0-9_]+)\s+ko\b/gi, "to $1"],
  [/\b([a-z0-9_]+)\s+se\b/gi, "from $1"],
  [/\bkar dunga\b|\bkar doonga\b|\bkarunga\b|\bkarungi\b|\bkarenge\b/gi, "will do"],
  [/\bkal\b/gi, "tomorrow"],
  [/\baaj\b/gi, "today"],
  [/\bhum\b/gi, "we"],
  [/\bmain\b/gi, "I"],
  [/\baap\b/gi, "you"],
  [/\bhai\b/gi, "is"],
  [/\bne\b/gi, ""],
  [/\bke liye\b/gi, "for"],
  [/\baur\b/gi, "and"],
  [/\blekin\b/gi, "but"],
  [/\bkyunki\b/gi, "because"],
  [/\bnahi\b/gi, "not"],
];

function applyHinglishFallback(input: string): { text: string; changed: boolean } {
  let out = input;
  for (const [pattern, replacement] of HINGLISH_PHRASE_MAP) {
    out = out.replace(pattern, replacement);
  }
  out = out
    .replace(/\bI\s+(.+?)\s+(by this evening|by tomorrow|tomorrow|today)\s+(will\s+\w+)/gi, "I $3 $1 $2")
    .replace(/\s+([,.!?])/g, "$1")
    .replace(/\s{2,}/g, " ")
    .trim();
  return {
    text: out,
    changed: out.toLowerCase() !== input.trim().toLowerCase(),
  };
}

function hasHinglishTokens(text: string): boolean {
  return /\b(theek|thik|kal|aaj|hum|main|karunga|karungi|kar dunga|karenge|kar rahe|abhi|nahi|haan|bilkul|sham|uske|baad|mein|diya|chahiye|lekin|kyunki)\b/i.test(
    text
  );
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const text = typeof body?.text === "string" ? body.text.trim() : "";
    const sourceLang = typeof body?.sourceLang === "string" ? body.sourceLang : "auto";
    const targetLang = typeof body?.targetLang === "string" ? body.targetLang : "en";

    if (!text) {
      return NextResponse.json({
        translatedText: "",
        detectedSourceLang: sourceLang,
        provider: "none",
      });
    }

    const hinglishDetected = hasHinglishTokens(text);

    // Attempt live translation via Google Translate endpoint (supports Hindi, Hinglish, and 100+ languages)
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 3500);
      const sl =
        hinglishDetected || sourceLang === "auto" || sourceLang.startsWith("en-")
          ? "auto"
          : sourceLang.split("-")[0];
      const tl = targetLang.split("-")[0] || "en";
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${encodeURIComponent(
        sl
      )}&tl=${encodeURIComponent(tl)}&dt=t&q=${encodeURIComponent(text)}`;

      const res = await fetch(url, { signal: controller.signal });
      clearTimeout(timer);

      if (res.ok) {
        const data = await res.json();
        const segments = Array.isArray(data?.[0]) ? data[0] : [];
        const joined = segments
          .map((s: unknown[]) => (Array.isArray(s) && typeof s[0] === "string" ? s[0] : ""))
          .join("")
          .trim();
        const detected = typeof data?.[2] === "string" ? data[2] : sl;

        // If Google translated it cleanly and didn't leave Hinglish words untranslated, return it
        if (joined && joined.toLowerCase() !== text.toLowerCase() && !hasHinglishTokens(joined)) {
          return NextResponse.json({
            translatedText: joined,
            detectedSourceLang: hinglishDetected ? "hi-en" : detected,
            provider: "google-translate",
          });
        }
      }
    } catch {
      // Offline or rate-limited fallback below
    }

    const fallback = applyHinglishFallback(text);
    return NextResponse.json({
      translatedText: fallback.changed ? fallback.text : text,
      detectedSourceLang: fallback.changed || hinglishDetected ? "hi-en" : sourceLang,
      provider: fallback.changed ? "hinglish-normalizer" : "passthrough",
    });
  } catch {
    return NextResponse.json({ error: "Invalid translation request" }, { status: 400 });
  }
}
