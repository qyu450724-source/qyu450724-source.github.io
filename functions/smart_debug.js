export async function onRequestPost({ request }) {
  const corsHeaders = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type' };
  const body = await request.json();
  const res = await fetch('https://qianfan.baidubce.com/v2/ai_search/chat/completions', {
    method: 'POST',
    headers: { 'X-Appbuilder-Authorization': 'Bearer ' + body.apiKey, 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages: [{ role: 'user', content: body.query }], stream: true }),
  });
  const text = await res.text();
  return new Response(JSON.stringify({ status: res.status, body: text }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
}
export async function onRequestOptions() {
  return new Response(null, { headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type' } });
}
