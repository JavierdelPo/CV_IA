// Lightweight Vercel Serverless Function interface
export interface VercelRequest {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  body: any;
}

export interface VercelResponse {
  status: (code: number) => VercelResponse;
  json: (body: any) => void;
}

import { GoogleGenAI } from '@google/genai';

// In-memory rate limiting per IP (10 requests per minute)
const rateLimitMap = new Map<string, { count: number; expiresAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);

  if (!record || now > record.expiresAt) {
    rateLimitMap.set(ip, { count: 1, expiresAt: now + 60 * 1000 });
    return true;
  }

  if (record.count >= 10) {
    return false;
  }

  record.count += 1;
  return true;
}

const GROUND_TRUTH_KNOWLEDGE = `
INFORMACIÓN OFICIAL Y VERIFICADA DE JAVIER DEL POZO ZAPIRAIN:
- Nombre: Javier del Pozo Zapirain
- Puesto actual: Data Analyst en Data Seed Metrics (Madrid).
- Experiencia laboral previa:
  * Responsable de Eventos en Executive Forum España (Marzo 2025 – Junio 2026, Madrid). Planificación de unos 16 eventos mensuales (desayunos informativos y mesas redondas) en sectores médico, farmacéutico, seguridad y medioambiental. Negociación con hoteles, captación y coordinación de ponentes, gestión de redes sociales.
  * Profesor Particular a estudiantes universitarios, Bachillerato y ESO.
  * Monitor de campamentos con Asociación Cultural Torcal (2018, 2020-2023, 2025) y entrenador de fútbol en MIF Fátima (2023).
- Formación académica:
  * Título Superior en Data Science en ESIC University (en curso, último año, turno de tarde 17:00 a 22:00).
  * Grado en Marketing por ESIC University (graduado).
  * Bachillerato en Fomento Fundación / Colegio Retamar.
- Habilidades técnicas e idiomas:
  * Microsoft Excel, Word, PowerPoint.
  * Microsoft Power BI (análisis y visualización).
  * Claude y ChatGPT.
  * Idiomas: Español (nativo), Inglés (B2).
- Voluntariado e intereses:
  * Banco de Alimentos con Cáritas (2020-2022, coordinador 2 últimos años).
  * Campos de trabajo con Asoc. Cultural Torcal y Parroquia Santa María de Caná en Asturias (2017), Vigo (2018) y Burgos (2021).
  * Intereses: Fútbol, fotografía, lectura, cine.
- Contacto:
  * Email: jdelpozozapirain@gmail.com
  * LinkedIn: https://www.linkedin.com/in/javier-del-pozo-zapirain-5a3127295
  * Ubicación: Pozuelo de Alarcón, Madrid.
`;

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed. Use POST.' });
  }

  // Rate Limiting by IP
  const clientIp = (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim() || 'unknown-ip';
  if (!checkRateLimit(clientIp)) {
    return res.status(429).json({
      error: 'Has superado el límite de preguntas por minuto. Por favor, espera un momento antes de preguntar de nuevo.',
    });
  }

  const { query, language = 'es' } = req.body || {};

  if (!query || typeof query !== 'string' || query.trim().length === 0) {
    return res.status(400).json({ error: 'La pregunta no puede estar vacía.' });
  }

  // Maximum input length restriction
  if (query.length > 250) {
    return res.status(400).json({
      error: 'La pregunta supera el límite máximo de 250 caracteres. Por favor, haz una pregunta más concisa.',
    });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      error: 'GEMINI_API_KEY no está configurada en el servidor. El asistente utilizará el modo de búsqueda local directa.',
      fallbackToLocal: true,
    });
  }

  const primaryModel = process.env.GEMINI_MODEL || 'gemini-1.5-flash';
  const fallbackModels = (process.env.GEMINI_FALLBACK_MODELS || 'gemini-1.5-pro,gemini-2.0-flash-exp')
    .split(',')
    .map((m) => m.trim());
  const modelsToTry = [primaryModel, ...fallbackModels];

  const ai = new GoogleGenAI({ apiKey });

  const systemInstruction = `
Eres el asistente oficial del perfil profesional de Javier del Pozo Zapirain.
REGLA INVIOLABLE: Responde ÚNICAMENTE utilizando los hechos proporcionados en el contexto oficial.
Si te preguntan algo que no figure en los datos (por ejemplo, métricas inventadas, empresas donde no ha trabajado, vida personal no mencionada, repositorios ficticios), debes responder con total honestidad indicando que dicha información no figura en los datos verificados del CV de Javier, y sugerir que le escriban a su correo: jdelpozozapirain@gmail.com.
Nunca inventes ningún dato, número, porcentaje, cliente o tecnología.
Sé directo, educado y responde en el idioma solicitado (${language === 'en' ? 'Inglés' : 'Español'}).

CONTEXTO OFICIAL VERIFICADO:
${GROUND_TRUTH_KNOWLEDGE}
`;

  let lastError: Error | null = null;

  for (const modelName of modelsToTry) {
    try {
      const response = await ai.models.generateContent({
        model: modelName,
        contents: query,
        config: {
          systemInstruction,
          temperature: 0.2, // Low temperature to prevent hallucinations
          maxOutputTokens: 300,
        },
      });

      const text = response.text;
      if (text) {
        return res.status(200).json({
          answer: text,
          model: modelName,
          source: 'gemini-api',
        });
      }
    } catch (err: unknown) {
      lastError = err as Error;
      // Continue to next fallback model
    }
  }

  return res.status(500).json({
    error: 'No se pudo generar respuesta con los modelos disponibles.',
    details: lastError?.message,
    fallbackToLocal: true,
  });
}
