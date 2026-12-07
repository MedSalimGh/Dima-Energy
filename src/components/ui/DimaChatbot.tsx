'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Send,
  Sparkles,
  CheckCircle2,
  Download,
  Database,
  ArrowRight,
  MessageCircle,
  ClipboardList,
} from 'lucide-react';
import { useLocale } from '@/i18n/LocaleContext';
import type { DiscoverySubmission } from '@/app/api/discovery/route';
import ElectricBorder from '@/components/ui/ElectricBorder';
import DimaBotAvatar from '@/components/ui/DimaBotAvatar';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  ctaSection?: string;
}

interface DimaChatbotProps {
  externalTriggerCount?: number;
}

const LOCAL_STORAGE_KEY = 'dimaenergy-discovery-backup';

function recommendPack(businessType: string, budget: string, alt: string): string {
  const b = businessType.toLowerCase();
  const bud = budget.toLowerCase();
  const a = alt.toLowerCase();

  if (a.includes('solar') || a.includes('solaire')) {
    return 'DimaCare (600 DT + 190 DT/mo)';
  }
  if (bud.includes('1,200') || bud.includes('1 200') || b.includes('hotel') || b.includes('hôtel')) {
    return 'Pack Intense (12 kW 3-ph / 15 kWh · 1,450 DT/mo)';
  }
  if (bud.includes('under 500') || bud.includes('moins de 500')) {
    return 'Pack Essentiel (5 kW / 5 kWh · 590 DT/mo)';
  }
  return 'Pack Pro (8 kW / 10 kWh · 950 DT/mo)';
}

export default function DimaChatbot({ externalTriggerCount = 0 }: DimaChatbotProps) {
  const { t, locale } = useLocale();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<'chat' | 'survey' | 'saved'>('chat');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  // Survey state (4 steps)
  const [surveyStep, setSurveyStep] = useState(0);
  const [businessType, setBusinessType] = useState('');
  const [mainProblem, setMainProblem] = useState('');
  const [currentAlternative, setCurrentAlternative] = useState('');
  const [alternativePain, setAlternativePain] = useState('');
  const [monthlyBudgetDt, setMonthlyBudgetDt] = useState('');
  const [contactName, setContactName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [surveyDonePack, setSurveyDonePack] = useState<string | null>(null);

  // Saved insights state
  const [savedItems, setSavedItems] = useState<DiscoverySubmission[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize welcome message on locale change if thread has only starter messages
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 0 || (prev.length === 1 && prev[0].id === 'welcome')) {
        return [{ id: 'welcome', sender: 'bot', text: t.chatbot.welcomeMessage }];
      }
      return prev;
    });
  }, [t.chatbot.welcomeMessage]);

  // Fetch saved submissions on mount and when externalTriggerCount increments
  const fetchSaved = async () => {
    try {
      const res = await fetch('/api/discovery');
      if (res.ok) {
        const data = (await res.json()) as { items?: DiscoverySubmission[] };
        if (Array.isArray(data.items)) {
          setSavedItems(data.items);
          return;
        }
      }
    } catch {
      // Fallback to localStorage below
    }
    try {
      const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setSavedItems(parsed);
      }
    } catch {
      // Ignore storage errors
    }
  };

  useEffect(() => {
    fetchSaved();
  }, [externalTriggerCount]);

  // Scroll to end auto-popup (triggers ONCE when visitor reaches the bottom of the page)
  useEffect(() => {
    try {
      if (window.sessionStorage.getItem('dimabot-end-popped') === '1') return;
    } catch {
      // Ignore storage access errors
    }

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll > 300 && scrollTop / maxScroll >= 0.86) {
        setOpen(true);
        try {
          window.sessionStorage.setItem('dimabot-end-popped', '1');
        } catch {
          // Ignore storage access errors
        }
        window.removeEventListener('scroll', handleScroll);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (open && tab === 'chat') {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open, tab]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const replyForQuery = (query: string): { text: string; ctaSection?: string } => {
    const q = query.toLowerCase();
    const isFr = locale === 'fr';

    if (q.includes('pric') || q.includes('cost') || q.includes('prix') || q.includes('combien') || q.includes('tarif') || q.includes('dt')) {
      return {
        text: isFr
          ? 'Nos hypothèses tarifaires BaaS HT (0 DT d’achat matériel) : Essentiel (5 kW/5 kWh) à 590 DT/mois (520 DT annuel), Pro (8 kW/10 kWh) à 950 DT/mois (850 DT annuel), Intense (12 kW 3-ph/15 kWh) à 1 450 DT/mois, plus DimaCare à 190 DT/mois pour sites déjà équipés.'
          : 'Proposed HT BaaS plans (0 DT hardware purchase): Essentiel (5 kW/5 kWh) at 590 DT/mo (520 DT annual eq.), Pro (8 kW/10 kWh) at 950 DT/mo (850 DT annual eq.), Intense (12 kW 3-ph/15 kWh) at 1,450 DT/mo, plus DimaCare at 190 DT/mo if already equipped.',
        ctaSection: '#pricing',
      };
    }

    if (q.includes('diesel') || q.includes('groupe') || q.includes('solar') || q.includes('solaire') || q.includes('ups') || q.includes('onduleur')) {
      return {
        text: isFr
          ? 'Contrairement au diesel (bruit/fumée interdits en ville, délai 10–30 s), aux UPS IT (5–15 min) ou au solaire comptant (15k–35k DT, batterie hors PROSOL), DimaEnergy bascule en <20 ms sans bruit avec maintenance incluse.'
          : 'Unlike diesel generators (urban noise/fumes, 10–30s lag), IT UPS (5–15 min), or outright solar+batteries (15k–35k DT cash, excluded from PROSOL), DimaEnergy transfers in <20 ms silently with maintenance included.',
        ctaSection: '#positioning',
      };
    }

    if (q.includes('sla') || q.includes('maint') || q.includes('whatsapp') || q.includes('alert') || q.includes('garantie')) {
      return {
        text: isFr
          ? 'Chaque abonnement inclut la supervision SIM/cloud 24/7, les alertes WhatsApp (coupure, dérive froid, gaspillage nocturne), un rapport mensuel et le remplacement batterie sous un SLA cible <4h.'
          : 'Every subscription includes 24/7 SIM/cloud monitoring, WhatsApp alerts (outages, cold-chain drift, overnight waste), monthly reports, and battery replacement under a <4h target SLA.',
        ctaSection: '#technology',
      };
    }

    if (q.includes('sfax') || q.includes('tunis') || q.includes('sousse') || q.includes('where') || q.includes('où')) {
      return {
        text: isFr
          ? 'La Phase 1 démarre à Sfax (Centre-Ville, Route de Tunis, Route Lafrane, Route El Ain, Route de Soukra), avant d’étendre vers Sousse, Monastir et le Grand Tunis.'
          : 'Phase 1 launches in Sfax (Centre-Ville, Route de Tunis, Route Lafrane, Route El Ain, Route de Soukra), followed by Phase 2 expansion to Sousse & Monastir and Greater Tunis.',
        ctaSection: '#about',
      };
    }

    if (q.includes('carbon') || q.includes('eco') || q.includes('env') || q.includes('steg') || q.includes('co2')) {
      return {
        text: isFr
          ? 'Notre section Impact s’appuie sur la CDN 3.0 Tunisie (-62 % d’intensité carbone visée d’ici 2035), le rapport STEG 2024 (418,9 gCO2eq/kWh en référence centrales), l’ANME (27 % bâtiments) et le cadre ANGED.'
          : 'Our Impact section benchmarks against Tunisia’s NDC 3.0 (-62% carbon intensity target by 2035), STEG 2024 plant reference (418.9 gCO2eq/kWh), ANME (27% buildings share), and ANGED waste governance.',
        ctaSection: '#impact',
      };
    }

    return {
      text: isFr
        ? 'Excellente question ! DimaEnergy protège les circuits critiques (froid, POS, cardio, réception) via une armoire LiFePO4 murale avec bascule <20 ms, sans achat matériel. Vous pouvez aussi répondre à notre Enquête 60s pour recevoir une recommandation chiffrée !'
        : 'Great question! DimaEnergy protects critical business circuits (cold rooms, POS, cardio, reception) via a wall-mounted LiFePO4 cabinet with <20 ms switchover and 0 DT hardware CAPEX. Try our 60s Survey tab for a tailored pack fit!',
      ctaSection: '#solution',
    };
  };

  const handleFaqClick = (question: string, answer: string) => {
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: question },
      { id: `b-${Date.now() + 1}`, sender: 'bot', text: answer },
    ]);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    const reply = replyForQuery(trimmed);
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: trimmed },
      { id: `b-${Date.now() + 1}`, sender: 'bot', text: reply.text, ctaSection: reply.ctaSection },
    ]);
    setInput('');
  };

  const handleSurveySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const rec = recommendPack(businessType, monthlyBudgetDt, currentAlternative);

    const payload = {
      locale,
      source: 'chatbot' as const,
      businessType,
      mainProblem,
      currentAlternative,
      alternativePain,
      monthlyBudgetDt,
      recommendedPack: rec,
      contactName,
      businessName,
      contactInfo,
    };

    try {
      const res = await fetch('/api/discovery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        await fetchSaved();
      }
    } catch {
      // Fallback saved locally below
    }

    try {
      const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
      const existing: DiscoverySubmission[] = raw ? JSON.parse(raw) : [];
      existing.push({
        id: `local-${Date.now()}`,
        createdAt: new Date().toISOString(),
        ...payload,
      });
      window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(existing.slice(-50)));
    } catch {
      // Ignore storage error
    }

    setSurveyDonePack(rec);
    setSubmitting(false);
  };

  const resetSurvey = () => {
    setSurveyStep(0);
    setBusinessType('');
    setMainProblem('');
    setCurrentAlternative('');
    setAlternativePain('');
    setMonthlyBudgetDt('');
    setContactName('');
    setBusinessName('');
    setContactInfo('');
    setSurveyDonePack(null);
  };

  const exportFile = (format: 'json' | 'csv') => {
    if (savedItems.length === 0) return;
    let blob: Blob;
    let filename: string;
    if (format === 'json') {
      blob = new Blob([JSON.stringify(savedItems, null, 2)], { type: 'application/json' });
      filename = 'dimaenergy-discovery-insights.json';
    } else {
      const headers = [
        'createdAt',
        'source',
        'locale',
        'businessType',
        'mainProblem',
        'currentAlternative',
        'alternativePain',
        'monthlyBudgetDt',
        'recommendedPack',
        'contactName',
        'businessName',
        'contactInfo',
      ];
      const rows = savedItems.map((item) =>
        headers
          .map((h) => {
            const val = String((item as unknown as Record<string, unknown>)[h] ?? '');
            return `"${val.replace(/"/g, '""')}"`;
          })
          .join(',')
      );
      blob = new Blob([[headers.join(','), ...rows].join('\n')], { type: 'text/csv;charset=utf-8' });
      filename = 'dimaenergy-discovery-insights.csv';
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!open) {
    return (
      <div className="fixed right-5 bottom-5 z-40">
        <ElectricBorder
          color="#B6F36B"
          speed={1.05}
          chaos={0.16}
          borderRadius={9999}
          displacement={22}
          glowOpacity={0.28}
        >
          <button
            type="button"
            onClick={() => {
              setOpen(true);
              try {
                window.sessionStorage.setItem('dimabot-end-popped', '1');
              } catch {
                // Ignore
              }
            }}
            aria-label={t.chatbot.launcherLabel}
            className="inline-flex items-center gap-2.5 rounded-full bg-[#091423] py-2 pr-4 pl-2.5 text-xs font-bold text-energy shadow-2xl transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-energy cursor-pointer"
          >
            <DimaBotAvatar size={30} />
            <span>{t.chatbot.launcherLabel}</span>
            {savedItems.length > 0 && (
              <span className="rounded-full bg-mint/20 px-1.5 py-0.5 font-mono text-[10px] text-mint tabular-nums">
                {savedItems.length}
              </span>
            )}
          </button>
        </ElectricBorder>
      </div>
    );
  }

  return (
    <div
      role="dialog"
      aria-label={t.chatbot.title}
      className="fixed right-4 bottom-4 z-50 w-[calc(100vw-2rem)] sm:right-5 sm:bottom-5 sm:w-[410px]"
    >
      <ElectricBorder
        color="#B6F36B"
        speed={0.85}
        chaos={0.14}
        borderRadius={22}
        displacement={28}
        glowOpacity={0.26}
      >
        <div className="flex max-h-[min(82vh,610px)] flex-col overflow-hidden rounded-[21px] border border-light/20 bg-navy text-light shadow-2xl overscroll-contain">
          {/* Header */}
          <div className="flex items-center justify-between border-b hairline-dark bg-charcoal px-4 py-3">
            <div className="flex items-center gap-2.5">
              <DimaBotAvatar size={34} />
              <div>
                <div className="flex items-center gap-1.5 font-display text-sm font-bold text-light">
                  <span>{t.chatbot.title}</span>
                  <span className="h-2 w-2 rounded-full bg-energy animate-pulse" aria-hidden="true" />
                </div>
                <div className="font-mono text-[10px] text-mint">{t.chatbot.subtitle}</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chatbot"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-light/15 bg-navy text-muted hover:text-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-energy cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* 3-Tab Switcher */}
          <div className="grid grid-cols-3 border-b hairline-dark bg-[#0A1626] p-1 font-mono text-[11px]">
            <button
              type="button"
              onClick={() => setTab('chat')}
              className={`flex items-center justify-center gap-1 rounded-lg py-1.5 transition-colors cursor-pointer ${
                tab === 'chat' ? 'bg-energy font-bold text-navy' : 'text-muted hover:text-light'
              }`}
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.chatbot.tabs.chat}</span>
            </button>
            <button
              type="button"
              onClick={() => setTab('survey')}
              className={`flex items-center justify-center gap-1 rounded-lg py-1.5 transition-colors cursor-pointer ${
                tab === 'survey' ? 'bg-energy font-bold text-navy' : 'text-muted hover:text-light'
              }`}
            >
              <ClipboardList className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.chatbot.tabs.survey}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setTab('saved');
                fetchSaved();
              }}
              className={`flex items-center justify-center gap-1 rounded-lg py-1.5 transition-colors cursor-pointer ${
                tab === 'saved' ? 'bg-mint font-bold text-navy' : 'text-muted hover:text-light'
              }`}
            >
              <Database className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {t.chatbot.tabs.saved} ({savedItems.length})
              </span>
            </button>
          </div>

          {/* TAB 1: GUIDE & FAQ */}
          {tab === 'chat' && (
            <>
              <div className="flex-1 space-y-3 overflow-y-auto p-4 text-xs leading-relaxed">
                {messages.map((m) => (
                  <div
                    key={m.id}
                    className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 ${
                        m.sender === 'user'
                          ? 'bg-energy font-medium text-navy'
                          : 'border border-light/12 bg-charcoal text-light/90'
                      }`}
                    >
                      <p>{m.text}</p>
                      {m.ctaSection && (
                        <a
                          href={m.ctaSection}
                          onClick={() => setOpen(false)}
                          className="mt-2 inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-energy hover:underline"
                        >
                          <span>{locale === 'fr' ? 'Voir la section' : 'Jump to section'}</span>
                          <ArrowRight className="h-3 w-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}

                {/* Discovery CTA Highlight */}
                <div className="rounded-xl border border-mint/30 bg-[#0A1E1C] p-3">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold text-mint">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.chatbot.welcomeFollowup}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setTab('survey')}
                    className="mt-2.5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-mint px-3 py-2 font-mono text-[11px] font-bold text-navy transition-colors hover:bg-energy cursor-pointer"
                  >
                    <span>{t.chatbot.startSurveyCta}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                {/* Suggested FAQ Chips */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {t.chatbot.faqChips.map((chip) => (
                    <button
                      key={chip.id}
                      type="button"
                      onClick={() => handleFaqClick(chip.question, chip.answer)}
                      className="rounded-xl border border-light/15 bg-charcoal px-2.5 py-1.5 text-left text-[11px] text-light/85 transition-colors hover:border-energy hover:text-energy cursor-pointer"
                    >
                      {chip.question}
                    </button>
                  ))}
                </div>
                <div ref={messagesEndRef} />
              </div>

              <form onSubmit={handleSend} className="flex gap-2 border-t hairline-dark bg-charcoal p-3">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={t.chatbot.inputPlaceholder}
                  className="flex-1 rounded-xl border border-light/15 bg-navy px-3 py-2 text-xs text-light placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-energy"
                />
                <button
                  type="submit"
                  aria-label={t.chatbot.sendAria}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-energy text-navy transition-colors hover:bg-mint cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </>
          )}

          {/* TAB 2: 60S PRODUCT DISCOVERY SURVEY */}
          {tab === 'survey' && (
            <div className="flex-1 overflow-y-auto p-4 text-xs">
              {surveyDonePack ? (
                <div className="space-y-4 py-3 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-energy/40 bg-energy/15 text-energy">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h4 className="font-display text-lg font-bold text-light">
                    {t.chatbot.survey.successTitle}
                  </h4>
                  <div className="rounded-xl border border-energy/35 bg-charcoal p-4 text-left">
                    <div className="font-mono text-[10px] text-muted">
                      {t.chatbot.survey.successRecommendation}
                    </div>
                    <div className="mt-1 font-display text-base font-bold text-energy">
                      {surveyDonePack}
                    </div>
                  </div>
                  <p className="text-[11px] leading-relaxed text-mint">
                    {t.chatbot.survey.successSavedNote}
                  </p>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setTab('saved')}
                      className="flex-1 rounded-xl border border-mint/40 bg-charcoal py-2.5 font-mono text-xs font-semibold text-mint hover:bg-slate cursor-pointer"
                    >
                      {t.chatbot.tabs.saved} ({savedItems.length})
                    </button>
                    <button
                      type="button"
                      onClick={resetSurvey}
                      className="flex-1 rounded-xl bg-energy py-2.5 font-mono text-xs font-bold text-navy hover:bg-mint cursor-pointer"
                    >
                      {t.chatbot.survey.restartSurvey}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSurveySubmit} className="space-y-4">
                  <p className="rounded-xl border border-light/10 bg-charcoal p-3 leading-relaxed text-light/85">
                    {t.chatbot.survey.intro}
                  </p>

                  {/* Progress Indicator */}
                  <div className="grid grid-cols-4 gap-1">
                    {t.chatbot.survey.stepLabels.map((lbl, idx) => (
                      <button
                        key={lbl}
                        type="button"
                        onClick={() => setSurveyStep(idx)}
                        className={`rounded-md py-1 font-mono text-[9.5px] transition-colors cursor-pointer ${
                          surveyStep === idx
                            ? 'bg-energy font-bold text-navy'
                            : idx < surveyStep
                              ? 'bg-mint/20 text-mint'
                              : 'bg-charcoal text-muted'
                        }`}
                      >
                        {lbl}
                      </button>
                    ))}
                  </div>

                  {/* Step 0: Business Type & Problem */}
                  {surveyStep === 0 && (
                    <div className="space-y-4">
                      <div>
                        <div className="mb-2 font-semibold text-light">
                          {t.chatbot.survey.qBusiness}
                        </div>
                        <div className="grid gap-1.5">
                          {t.chatbot.survey.businessOptions.map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setBusinessType(opt)}
                              className={`rounded-xl border px-3 py-2 text-left transition-colors cursor-pointer ${
                                businessType === opt
                                  ? 'border-energy bg-energy/15 text-energy font-semibold'
                                  : 'border-light/12 bg-charcoal text-light/85 hover:border-light/30'
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <div className="mb-2 font-semibold text-light">
                          {t.chatbot.survey.qProblem}
                        </div>
                        <div className="grid gap-1.5">
                          {t.chatbot.survey.problemOptions.map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setMainProblem(opt)}
                              className={`rounded-xl border px-3 py-2 text-left transition-colors cursor-pointer ${
                                mainProblem === opt
                                  ? 'border-mint bg-mint/15 text-mint font-semibold'
                                  : 'border-light/12 bg-charcoal text-light/85 hover:border-light/30'
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSurveyStep(1)}
                        className="w-full rounded-xl bg-energy py-2.5 font-semibold text-navy hover:bg-mint cursor-pointer"
                      >
                        {locale === 'fr' ? 'Suivant →' : 'Next →'}
                      </button>
                    </div>
                  )}

                  {/* Step 1: Current Alternative & Pain */}
                  {surveyStep === 1 && (
                    <div className="space-y-4">
                      <div>
                        <div className="mb-2 font-semibold text-light">
                          {t.chatbot.survey.qAlternative}
                        </div>
                        <div className="grid gap-1.5">
                          {t.chatbot.survey.alternativeOptions.map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setCurrentAlternative(opt)}
                              className={`rounded-xl border px-3 py-2 text-left transition-colors cursor-pointer ${
                                currentAlternative === opt
                                  ? 'border-energy bg-energy/15 text-energy font-semibold'
                                  : 'border-light/12 bg-charcoal text-light/85 hover:border-light/30'
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>

                      <label className="block">
                        <span className="mb-1.5 block font-semibold text-light">
                          {t.chatbot.survey.qAlternativePain}
                        </span>
                        <textarea
                          rows={2}
                          value={alternativePain}
                          onChange={(e) => setAlternativePain(e.target.value)}
                          placeholder={t.chatbot.survey.alternativePainPlaceholder}
                          className="w-full rounded-xl border border-light/15 bg-charcoal px-3 py-2 text-xs text-light placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-energy"
                        />
                      </label>

                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setSurveyStep(0)}
                          className="rounded-xl border border-light/15 bg-charcoal px-4 py-2.5 text-muted hover:text-light cursor-pointer"
                        >
                          {locale === 'fr' ? '← Retour' : '← Back'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setSurveyStep(2)}
                          className="flex-1 rounded-xl bg-energy py-2.5 font-semibold text-navy hover:bg-mint cursor-pointer"
                        >
                          {locale === 'fr' ? 'Suivant →' : 'Next →'}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Step 2: Willingness to Pay */}
                  {surveyStep === 2 && (
                    <div className="space-y-4">
                      <div>
                        <div className="mb-2 font-semibold text-light">
                          {t.chatbot.survey.qBudget}
                        </div>
                        <div className="grid gap-1.5">
                          {t.chatbot.survey.budgetOptions.map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setMonthlyBudgetDt(opt)}
                              className={`rounded-xl border px-3 py-2.5 text-left font-mono transition-colors cursor-pointer ${
                                monthlyBudgetDt === opt
                                  ? 'border-energy bg-energy/15 text-energy font-bold'
                                  : 'border-light/12 bg-charcoal text-light/85 hover:border-light/30'
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setSurveyStep(1)}
                          className="rounded-xl border border-light/15 bg-charcoal px-4 py-2.5 text-muted hover:text-light cursor-pointer"
                        >
                          {locale === 'fr' ? '← Retour' : '← Back'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setSurveyStep(3)}
                          className="flex-1 rounded-xl bg-energy py-2.5 font-semibold text-navy hover:bg-mint cursor-pointer"
                        >
                          {locale === 'fr' ? 'Suivant →' : 'Next →'}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Step 3: Optional Contact + Submit */}
                  {surveyStep === 3 && (
                    <div className="space-y-3">
                      <div className="font-semibold text-light">{t.chatbot.survey.qContact}</div>
                      <input
                        type="text"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder={t.chatbot.survey.contactNamePlaceholder}
                        className="w-full rounded-xl border border-light/15 bg-charcoal px-3 py-2 text-xs text-light placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-energy"
                      />
                      <input
                        type="text"
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        placeholder={t.chatbot.survey.contactBusinessPlaceholder}
                        className="w-full rounded-xl border border-light/15 bg-charcoal px-3 py-2 text-xs text-light placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-energy"
                      />
                      <input
                        type="text"
                        value={contactInfo}
                        onChange={(e) => setContactInfo(e.target.value)}
                        placeholder={t.chatbot.survey.contactInfoPlaceholder}
                        className="w-full rounded-xl border border-light/15 bg-charcoal px-3 py-2 text-xs text-light placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-energy"
                      />
                      <p className="text-[10.5px] text-muted">{t.chatbot.survey.skipContactHint}</p>

                      <div className="flex gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => setSurveyStep(2)}
                          className="rounded-xl border border-light/15 bg-charcoal px-4 py-2.5 text-muted hover:text-light cursor-pointer"
                        >
                          {locale === 'fr' ? '← Retour' : '← Back'}
                        </button>
                        <button
                          type="submit"
                          disabled={submitting}
                          className="flex-1 rounded-xl bg-energy py-2.5 font-bold text-navy hover:bg-mint disabled:opacity-60 cursor-pointer"
                        >
                          {submitting ? t.chatbot.survey.submitting : t.chatbot.survey.submitBtn}
                        </button>
                      </div>
                    </div>
                  )}
                </form>
              )}
            </div>
          )}

          {/* TAB 3: SAVED DISCOVERY VAULT */}
          {tab === 'saved' && (
            <div className="flex-1 space-y-3 overflow-y-auto p-4 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="font-display text-sm font-semibold text-light">
                    {t.chatbot.savedVault.title}
                  </div>
                  <div className="font-mono text-[10px] text-mint">
                    {t.chatbot.savedVault.totalPrefix} {savedItems.length}
                  </div>
                </div>
                {savedItems.length > 0 && (
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => exportFile('json')}
                      className="inline-flex items-center gap-1 rounded-lg border border-energy/40 bg-energy/10 px-2.5 py-1 font-mono text-[10px] text-energy hover:bg-energy hover:text-navy cursor-pointer"
                    >
                      <Download className="h-3 w-3" aria-hidden="true" />
                      <span>{t.chatbot.savedVault.exportJson}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => exportFile('csv')}
                      className="inline-flex items-center gap-1 rounded-lg border border-mint/40 bg-mint/10 px-2.5 py-1 font-mono text-[10px] text-mint hover:bg-mint hover:text-navy cursor-pointer"
                    >
                      <Download className="h-3 w-3" aria-hidden="true" />
                      <span>{t.chatbot.savedVault.exportCsv}</span>
                    </button>
                  </div>
                )}
              </div>

              {savedItems.length === 0 ? (
                <div className="rounded-xl border border-light/10 bg-charcoal p-5 text-center text-muted">
                  {t.chatbot.savedVault.empty}
                </div>
              ) : (
                <div className="space-y-2.5">
                  {savedItems.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl border border-light/12 bg-charcoal p-3 space-y-1"
                    >
                      <div className="flex items-center justify-between font-mono text-[10px]">
                        <span className="text-energy font-semibold">{item.businessType}</span>
                        <span className="text-muted">
                          {new Date(item.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="text-[11px] text-light/90">{item.mainProblem}</div>
                      <div className="font-mono text-[10px] text-muted">
                        {t.chatbot.savedVault.altLabel}: {item.currentAlternative}
                      </div>
                      <div className="font-mono text-[10px] text-mint">
                        {t.chatbot.savedVault.budgetLabel}: {item.monthlyBudgetDt} →{' '}
                        {item.recommendedPack}
                      </div>
                      {(item.businessName || item.contactName) && (
                        <div className="border-t border-light/10 pt-1 font-mono text-[10px] text-light/75">
                          {item.contactName} {item.businessName ? `· ${item.businessName}` : ''}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </ElectricBorder>
    </div>
  );
}
