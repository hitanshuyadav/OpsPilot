import { NextRequest, NextResponse } from 'next/server';
import { IncidentInput, DevOpsDomain } from '@/lib/types';
import { buildOpsPilotPrompt } from '@/lib/prompt-builder';
import { generateGemmaResponse, DEFAULT_GEMMA_MODEL } from '@/lib/gemma';
import { parseGemmaResponse } from '@/lib/response-parser';

const VALID_DOMAINS: DevOpsDomain[] = ['aws', 'kubernetes', 'docker', 'terraform', 'linux', 'cicd'];

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<IncidentInput>;

    // 1. Validate Input
    if (!body || typeof body !== 'object') {
      return NextResponse.json(
        { error: 'Invalid request body. Expected JSON object.' },
        { status: 400 }
      );
    }

    const { domain, incident, context, history } = body;

    if (!incident || typeof incident !== 'string' || incident.trim().length === 0) {
      return NextResponse.json(
        { error: 'Incident description or error log is required.' },
        { status: 400 }
      );
    }

    if (!domain || !VALID_DOMAINS.includes(domain as DevOpsDomain)) {
      return NextResponse.json(
        { error: `Invalid domain '${domain}'. Must be one of: ${VALID_DOMAINS.join(', ')}.` },
        { status: 400 }
      );
    }

    // 2. Validate Server Environment API Key
    const apiKey = process.env.GOOGLE_API_KEY;
    if (!apiKey || apiKey.trim() === '') {
      return NextResponse.json(
        {
          error:
            'GOOGLE_API_KEY environment variable is not configured on the server. Please set GOOGLE_API_KEY in your .env or server environment to enable Gemma analysis.',
          code: 'MISSING_API_KEY',
        },
        { status: 503 }
      );
    }

    // 3. Build Prompt for Gemma
    const promptInput: IncidentInput = {
      domain: domain as DevOpsDomain,
      incident: incident.trim(),
      context: typeof context === 'string' ? context.trim() : undefined,
      history: Array.isArray(history) ? history : undefined,
    };

    const prompt = buildOpsPilotPrompt(promptInput);

    // 4. Generate Content with Gemma API
    const rawGemmaOutput = await generateGemmaResponse(prompt);

    // 5. Parse Structured Response
    const report = parseGemmaResponse(rawGemmaOutput);

    return NextResponse.json({
      success: true,
      model: process.env.GEMMA_MODEL || DEFAULT_GEMMA_MODEL,
      report,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    console.error('OpsPilot API error:', message);

    // Handle known Gemma / API errors
    if (message.includes('API key') || message.includes('API_KEY')) {
      return NextResponse.json(
        {
          error: 'Authentication failed with Google AI API. Please verify GOOGLE_API_KEY configuration.',
          code: 'INVALID_API_KEY',
        },
        { status: 401 }
      );
    }

    if (message.includes('429') || message.includes('RESOURCE_EXHAUSTED') || message.includes('rate limit')) {
      return NextResponse.json(
        {
          error: 'Gemma API rate limit reached. Please wait a moment and try again.',
          code: 'RATE_LIMIT',
        },
        { status: 429 }
      );
    }

    return NextResponse.json(
      {
        error: `OpsPilot diagnostic analysis failed: ${message}`,
      },
      { status: 500 }
    );
  }
}
