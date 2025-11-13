// Server-side DeepSeek helper for itinerary generation fallback
// Only imported by API routes. Uses an OpenAI-compatible chat completion format.

export interface DeepSeekGenerateArgs {
  prompt: string;
  model?: string; // Adjust model name if needed
}

// Default DeepSeek reasoning or chat model. Change if your key has access to others.
const DEFAULT_MODEL = 'deepseek-chat';

export async function generateWithDeepSeek({ prompt, model = DEFAULT_MODEL }: DeepSeekGenerateArgs): Promise<string> {
  const apiKey = process.env.DEEPSEEK_API_KEY;
  if (!apiKey) throw new Error('DEEPSEEK_API_KEY not configured');

  const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model,
      messages: [ { role: 'user', content: prompt } ],
      temperature: 0.7
    })
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`DeepSeek API error (${response.status}): ${errText}`);
  }

  const data = await response.json();
  const text = data?.choices?.[0]?.message?.content;
  if (!text || text.trim().length === 0) throw new Error('DeepSeek returned empty content');
  return text.trim();
}

