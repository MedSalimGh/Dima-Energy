import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

export interface DiscoverySubmission {
  id: string;
  createdAt: string;
  locale: 'en' | 'fr';
  source: 'chatbot' | 'contact-form';
  businessType: string;
  mainProblem: string;
  currentAlternative: string;
  alternativePain: string;
  monthlyBudgetDt: string;
  recommendedPack: string;
  contactName?: string;
  businessName?: string;
  contactInfo?: string;
  notes?: string;
}

const DATA_DIR = path.join(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'discovery-responses.json');

async function readSubmissions(): Promise<DiscoverySubmission[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function GET() {
  const items = await readSubmissions();
  return NextResponse.json({ count: items.length, items: items.slice(-50).reverse() });
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Partial<DiscoverySubmission>;
    const clean = (val: unknown, max = 300): string =>
      typeof val === 'string' ? val.trim().slice(0, max) : '';

    const entry: DiscoverySubmission = {
      id: `dima-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: new Date().toISOString(),
      locale: body.locale === 'fr' ? 'fr' : 'en',
      source: body.source === 'contact-form' ? 'contact-form' : 'chatbot',
      businessType: clean(body.businessType, 120) || 'Unspecified',
      mainProblem: clean(body.mainProblem, 240) || 'Unspecified',
      currentAlternative: clean(body.currentAlternative, 160) || 'None / Unspecified',
      alternativePain: clean(body.alternativePain, 240),
      monthlyBudgetDt: clean(body.monthlyBudgetDt, 80) || 'Unspecified',
      recommendedPack: clean(body.recommendedPack, 80) || 'Pro',
      contactName: clean(body.contactName, 120) || undefined,
      businessName: clean(body.businessName, 120) || undefined,
      contactInfo: clean(body.contactInfo, 160) || undefined,
      notes: clean(body.notes, 400) || undefined,
    };

    await fs.mkdir(DATA_DIR, { recursive: true });
    const existing = await readSubmissions();
    existing.push(entry);
    await fs.writeFile(DATA_FILE, JSON.stringify(existing, null, 2), 'utf8');

    return NextResponse.json({ ok: true, id: entry.id, count: existing.length });
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid submission payload' }, { status: 400 });
  }
}
