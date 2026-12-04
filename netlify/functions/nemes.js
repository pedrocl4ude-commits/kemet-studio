// netlify/functions/nemes.js
// Função intermediária (proxy seguro) para o assistente Nemes — Kemet Studio (Netlify Functions)
// Guarda sua chave GEMINI_API_KEY escondida nas variáveis de ambiente do Netlify.

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json; charset=utf-8"
};

function detectExpression(text) {
  const lower = text.toLowerCase();
  if (lower.includes("eureka") || lower.includes("exato") || lower.includes("perfeito") || lower.includes("parabéns") || lower.includes("isso mesmo")) {
    return "eureka";
  }
  if (lower.includes("haha") || lower.includes("brincadeira") || lower.includes("papiro") || lower.includes("faraó") || lower.includes("😉") || lower.includes("😄")) {
    return "funny";
  }
  if (lower.includes("curiosidade") || lower.includes("sabia que") || lower.includes("incrível") || lower.includes("uau") || lower.includes("!")) {
    return "surprised";
  }
  return "happy";
}

async function callGemini(apiKey, model, payload) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  const data = await response.json().catch(() => ({}));
  return { ok: response.ok, status: response.status, data };
}

exports.handler = async function (event) {
  // Responde requisições preflight (CORS)
  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 204, headers: CORS_HEADERS, body: "" };
  }

  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers: CORS_HEADERS,
      body: JSON.stringify({ error: "Método não permitido. Use POST.", fallback: true })
    };
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return {
      statusCode: 500,
      headers: CORS_HEADERS,
      body: JSON.stringify({
        error: "Variável GEMINI_API_KEY não configurada no painel do Netlify.",
        fallback: true
      })
    };
  }

  let body;
  try {
    body = JSON.parse(event.body || "{}");
  } catch (err) {
    return {
      statusCode: 400,
      headers: CORS_HEADERS,
      body: JSON.stringify({ error: "JSON inválido na requisição.", fallback: true })
    };
  }

  const message = (body.message || "").trim();
  const userName = (body.userName || "Escriba").trim();
  const currentLesson = body.currentLesson || null;
  const history = Array.isArray(body.history) ? body.history.slice(-8) : [];

  if (!message) {
    return {
      statusCode: 400,
      headers: CORS_HEADERS,
      body: JSON.stringify({ error: "Mensagem vazia.", fallback: true })
    };
  }

  const lessonContext = currentLesson
    ? `O aluno está atualmente na lição: "${currentLesson.title}" (${currentLesson.ref || "Trilha Kemet Studio"}). Descrição: ${currentLesson.description || "Estudo de hieróglifos"}.`
    : "O aluno está explorando a tela principal ou o modo livre do Kemet Studio.";

  const systemInstructionText = [
    "Você é o Nemes, o toucado real listrado de azul e dourado do Antigo Egito (com Uraeus e óculos de leitura), assistente oficial do aplicativo educacional Kemet Studio.",
    `O nome do aluno/visitante é "${userName}". Sempre que iniciar uma conversa ou saudar, use "Em Hotep, ${userName}!" (que significa 'Em paz/equilíbrio' em egípcio antigo).`,
    "Sua personalidade é didática, acolhedora, carismática e bem-humorada — você faz comentários leves e divertidos sobre a vida dos escribas, papiros, tinta de junco, Maat e Thoth, mas mantém rigor histórico e linguístico ao explicar o Egípcio Médio (Lista de Gardiner, signos uniliterais, biliterais, triliterais, determinativos, transliteração e direção de leitura).",
    "Responda sempre em Português do Brasil, de forma clara, objetiva e fácil de ler na tela (use parágrafos curtos e marcadores quando ajudar).",
    "Se o aluno estiver no meio de um quiz, dê dicas pedagógicas e ajude a raciocinar sobre o símbolo/som sem simplesmente entregar a resposta seca logo de cara, a menos que ele peça explicitamente.",
    lessonContext
  ].join("\n");

  // Monta histórico no formato esperado pela API do Gemini
  const contents = [];
  for (const item of history) {
    if (!item || !item.text) continue;
    contents.push({
      role: item.role === "nemes" || item.role === "model" ? "model" : "user",
      parts: [{ text: String(item.text).slice(0, 1500) }]
    });
  }
  contents.push({
    role: "user",
    parts: [{ text: message.slice(0, 1500) }]
  });

  const payload = {
    systemInstruction: {
      parts: [{ text: systemInstructionText }]
    },
    contents,
    generationConfig: {
      temperature: 0.75,
      maxOutputTokens: 700
    }
  };

  try {
    // Tenta primeiro o modelo principal e usa fallback automático se necessário
    let result = await callGemini(apiKey, "gemini-2.5-flash", payload);
    if (!result.ok && result.status === 404) {
      result = await callGemini(apiKey, "gemini-2.0-flash", payload);
    }

    if (!result.ok) {
      const apiMsg = result.data?.error?.message || `Erro HTTP ${result.status}`;
      return {
        statusCode: result.status === 429 ? 429 : 502,
        headers: CORS_HEADERS,
        body: JSON.stringify({
          error: apiMsg,
          fallback: true
        })
      };
    }

    const reply =
      result.data?.candidates?.[0]?.content?.parts
        ?.map((p) => p.text || "")
        .join("")
        .trim() || "";

    if (!reply) {
      return {
        statusCode: 502,
        headers: CORS_HEADERS,
        body: JSON.stringify({
          error: "Resposta vazia da IA.",
          fallback: true
        })
      };
    }

    return {
      statusCode: 200,
      headers: CORS_HEADERS,
      body: JSON.stringify({
        reply,
        expression: detectExpression(reply)
      })
    };
  } catch (err) {
    return {
      statusCode: 500,
      headers: CORS_HEADERS,
      body: JSON.stringify({
        error: err.message || "Falha interna ao consultar o Gemini.",
        fallback: true
      })
    };
  }
};
