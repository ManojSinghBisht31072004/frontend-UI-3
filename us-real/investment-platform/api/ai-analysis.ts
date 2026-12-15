import type { IncomingMessage, ServerResponse } from 'node:http';
import { GoogleGenAI, Type } from '@google/genai';

interface AnalysisRequestBody {
  kind?: 'deal' | 'renovation';
  inputs?: Record<string, unknown>;
  outputs?: Record<string, unknown>;
  input?: Record<string, unknown>;
  estimate?: Record<string, unknown>;
}

function readJsonBody(req: IncomingMessage): Promise<AnalysisRequestBody> {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += String(chunk);
    });
    req.on('end', () => {
      try {
        resolve(raw ? (JSON.parse(raw) as AnalysisRequestBody) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: 'Method not allowed' }));
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    res.statusCode = 503;
    res.setHeader('Content-Type', 'application/json');
    res.end(
      JSON.stringify({
        error: 'GEMINI_API_KEY is not configured on the server.',
      })
    );
    return;
  }

  try {
    const body = await readJsonBody(req);
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const prompt =
      body.kind === 'renovation'
        ? `You are a US residential real estate renovation underwriting assistant. Review these user-provided planning inputs and algorithmic range, explain sequencing considerations, identify realistic risk areas, and explicitly state this is a planning benchmark and not a verified contractor quote.\nInput: ${JSON.stringify(
            body.input
          )}\nEstimate: ${JSON.stringify(body.estimate)}`
        : `You are a US residential real estate investment underwriting assistant. Summarize the investment profile based strictly on the user's editable deal numbers, highlight 3 underwriting risks, and suggest 3 due-diligence steps. Never invent live market statistics.\nInputs: ${JSON.stringify(
            body.inputs
          )}\nCalculated Outputs: ${JSON.stringify(body.outputs)}`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            keyRisks: { type: Type.ARRAY, items: { type: Type.STRING } },
            actionRecommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
        },
      },
    });

    const parsed = JSON.parse((response.text ?? '{}').trim()) as {
      summary?: string;
      keyRisks?: string[];
      actionRecommendations?: string[];
    };

    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');
    res.end(
      JSON.stringify({
        mode: 'live-llm',
        summary: parsed.summary ?? 'Analysis complete.',
        keyRisks: parsed.keyRisks ?? [],
        actionRecommendations: parsed.actionRecommendations ?? [],
        disclaimer:
          'AI Underwriting Commentary — Always verify financials, comparables, and contractor bids independently before closing.',
      })
    );
  } catch (error) {
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json');
    res.end(
      JSON.stringify({
        error: error instanceof Error ? error.message : 'Unable to generate AI analysis.',
      })
    );
  }
}
