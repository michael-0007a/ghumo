// Server-side direct Google Gemini helper (optional fallback if OPENROUTER_API_KEY is absent)
// Uses Gemini REST API (via generative-language models) for JSON itinerary generation.
// Only imported by API routes when GEMINI_API_KEY is set.

export interface GeminiGenerateArgs {
  prompt: string;
  model?: string; // Default Gemini Flash model suitable for JSON tasks
  maxRetries?: number;
}

const DEFAULT_MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
const RETRY_BASE_DELAY_MS = 1500; // initial backoff

function pickKey(): string | undefined {
  // Allow rotation via GEMINI_API_KEY_ALT (if provided)
  return process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY_ALT;
}

export async function generateWithGemini({ prompt, model = DEFAULT_MODEL, maxRetries = 3 }: GeminiGenerateArgs): Promise<string> {
  const apiKey = pickKey();
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY not configured');
  }

  let attempt = 0;
  let lastError: any;

  while (attempt <= maxRetries) {
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [ { role: 'user', parts: [ { text: prompt } ] } ],
          generationConfig: { temperature: 0.7, responseMimeType: 'application/json' }
        })
      });

      if (!response.ok) {
        const errText = await response.text();
        // Rate limit handling (429)
        if (response.status === 429) {
          lastError = new Error(`Gemini rate limit (429): ${errText}`);
          if (attempt < maxRetries) {
            const delay = RETRY_BASE_DELAY_MS * Math.pow(2, attempt); // exponential backoff
            console.warn(`⚠️ Gemini 429 rate limit - retrying in ${delay}ms (attempt ${attempt + 1}/${maxRetries})`);
            await new Promise(r => setTimeout(r, delay));
            attempt++;
            continue;
          }
        }
        // For other errors, throw immediately
        throw new Error(`Gemini API error (${response.status}): ${errText}`);
      }

      const data = await response.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!text || text.trim().length === 0) {
        throw new Error('Gemini returned empty content');
      }
      return text.trim();

    } catch (err: any) {
      lastError = err;
      if (attempt >= maxRetries) break;
      // Only retry on explicit rate limit errors we already handled above; other errors break immediately
      if (!/rate limit|429/i.test(err.message)) {
        throw err;
      }
      attempt++;
    }
  }

  throw lastError || new Error('Gemini generation failed after retries');
}
