import express from 'express';
const app = express();
app.use(express.json({ limit: '1mb' }));
app.use(express.static('public'));
const KEY = process.env.GEMINI_API_KEY, MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
app.post('/api/ai', async (req, res) => {
  if (!KEY) return res.status(503).json({ error: 'GEMINI_API_KEY not set' });
  const { prompt, json, system } = req.body || {};
  if (!prompt) return res.status(400).json({ error: 'prompt required' });
  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': KEY },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: String(prompt).slice(0, 12000) }] }],
        ...(system && { systemInstruction: { parts: [{ text: system }] } }),
        ...(json && { generationConfig: { responseMimeType: 'application/json' } })
      })
    });
    const d = await r.json();
    const text = d?.candidates?.[0]?.content?.parts?.map(p => p.text).join('') || '';
    if (!text) return res.status(502).json({ error: 'empty response' });
    res.json({ text });
  } catch (e) { res.status(500).json({ error: 'upstream failure' }); }
});
app.listen(process.env.PORT || 3000, () => console.log('CareerOS running on http://localhost:' + (process.env.PORT || 3000)));
