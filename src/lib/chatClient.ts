export interface ChatMsg {
  role: 'user' | 'assistant';
  content: string;
}

/** Llama al endpoint de IsmaBot (portfolio-backend-v1 → /Utilitie/Chat/ask). */
export async function askChat(api: string, auth: string | undefined, messages: ChatMsg[], locale: 'es' | 'en'): Promise<string> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (auth) headers['Authorization'] = `Basic ${btoa(auth)}`;
  const resp = await fetch(api, {
    method: 'POST',
    headers,
    body: JSON.stringify({ messages, locale }),
  });
  const data = await resp.json().catch(() => ({}));
  if (!resp.ok || data?.error) throw new Error(data?.errorDescription || `HTTP ${resp.status}`);
  return (data?.reply ?? '').toString();
}
