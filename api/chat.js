// api/chat.js
// 这是一个 Vercel Serverless Function。
// 它运行在服务器端,浏览器永远看不到这个文件里的内容。
// API key 从环境变量读取(在 Vercel 后台设置,而不是写在代码里)。

export default async function handler(req, res) {
  // 只接受 POST 请求
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { messages, system } = req.body;

    if (!Array.isArray(messages)) {
      return res.status(400).json({ error: 'messages 必须是数组' });
    }

    // Groq 用的是 OpenAI 兼容格式:
    // - system prompt 要作为 messages 数组里的第一条,role 为 "system"
    // - 鉴权用 Authorization: Bearer <key>,不是 x-api-key
    // - 返回结果字段是 choices[0].message.content,不是 content 数组
    const groqMessages = [
      { role: 'system', content: system || '' },
      ...messages
    ];

    const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.GROQ_API_KEY}` // 从 Vercel 环境变量读取,安全
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile', // Groq 上速度快、效果不错的开源模型
        max_tokens: 1000,
        messages: groqMessages
      })
    });

    const data = await groqRes.json();

    if (!groqRes.ok) {
      console.error('Groq API error:', data);
      return res.status(groqRes.status).json({ error: data });
    }

    // 把 Groq 的返回格式,转换成前端期待的格式(模拟 Anthropic 的 content 数组结构)
    const replyText = data.choices?.[0]?.message?.content || '';
    return res.status(200).json({
      content: [{ type: 'text', text: replyText }]
    });
  } catch (err) {
    console.error('Server error:', err);
    return res.status(500).json({ error: '服务器内部错误' });
  }
}
