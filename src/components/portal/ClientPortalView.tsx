'use client';

import React, { useState } from 'react';
import {
  Zap,
  Shield,
  Bot,
  CheckCircle2,
  Trash2,
  Plus,
  MessageSquare,
  FileText,
  Download,
  ExternalLink,
  Activity,
} from 'lucide-react';
import { useLocale } from '@/i18n/LocaleContext';
import { portalCopy } from '@/i18n/portalCopy';
import { portalApi } from '@/lib/portalApi';
import type { ClientDashboardPayload, PortalPackInfo } from '@/lib/portalTypes';
import ElectricBorder from '@/components/ui/ElectricBorder';

interface ClientPortalViewProps {
  data: ClientDashboardPayload;
  packs: Record<string, PortalPackInfo>;
  smtpConfigured: boolean;
  onRefresh: () => Promise<void>;
  onToast: (title: string, msg: string, linkUrl?: string, linkLabel?: string) => void;
}

function fmtMins(m: number) {
  const hh = Math.floor(m / 60);
  const mm = m % 60;
  return `${hh}h ${String(mm).padStart(2, '0')}m`;
}

export default function ClientPortalView({
  data,
  packs,
  smtpConfigured,
  onRefresh,
  onToast,
}: ClientPortalViewProps) {
  const { locale } = useLocale();
  const c = portalCopy[locale].client;

  const [tab, setTab] = useState<'live' | 'notifs' | 'invoices' | 'ai' | 'trace'>('live');
  const [busy, setBusy] = useState(false);

  // Add equipment form
  const [eqName, setEqName] = useState('');
  const [eqCat, setEqCat] = useState('Froid');
  const [eqKw, setEqKw] = useState('1.5');
  const [eqVital, setEqVital] = useState('1');

  // AI simulator (mirrors Nour's calcAiGain formula)
  const [aiBill, setAiBill] = useState(1400);
  const [aiEqCount, setAiEqCount] = useState(3);
  const [aiCuts, setAiCuts] = useState(4);

  // Profile form
  const [profPhone, setProfPhone] = useState(data.user.phone_whatsapp);
  const [profPack, setProfPack] = useState(data.user.pack_id);
  const [profCycle, setProfCycle] = useState<'monthly' | 'annual'>(data.user.billing_cycle);

  const u = data.user;
  const m = data.metrics;
  const packInfo = packs[u.pack_id] ?? { name: u.pack_id, tag: '' };
  const pendingApprovals = data.approvals.filter((a) => a.status === 'pending');

  const isOutage = u.grid_status === 'outage';
  const isSurge = u.grid_status === 'surge';

  const aiBillSave = Math.round(aiBill * 12 * 0.15);
  const aiLossSave = Math.round(aiCuts * (220 + aiEqCount * 65) + aiEqCount * 280);

  const runScenario = async (type: 'outage' | 'surge' | 'ai-alert' | 'restore') => {
    setBusy(true);
    try {
      const res = await portalApi<{
        saving_dt?: number;
        dispatch?: { wa_link?: string };
      }>(`/api/scenarios/${type}`, 'POST');

      if (type === 'outage') {
        onToast(
          '⚡ STEG Outage Simulated (14 ms)',
          'Approval notification dispatched to Email & WhatsApp.',
          res.dispatch?.wa_link,
          'Open in WhatsApp'
        );
      } else if (type === 'surge') {
        onToast('🛡️ 265V Surge Blocked', 'Equipment protected & logged in traceability.');
      } else if (type === 'ai-alert') {
        onToast(
          '🤖 DimaAI Loss Alert Sent',
          `Detected waste (+${Math.round(res.saving_dt || 0)} DT/mo).`,
          res.dispatch?.wa_link,
          'Open in WhatsApp'
        );
      } else {
        onToast('✓ STEG Grid Restored', 'Automatic battery recharge resumed.');
      }
      await onRefresh();
    } catch (err) {
      onToast('Error', err instanceof Error ? err.message : 'Scenario error');
    } finally {
      setBusy(false);
    }
  };

  const resolveApproval = async (token: string, decision: 'approved' | 'rejected') => {
    setBusy(true);
    try {
      await portalApi(`/api/approvals/${token}/resolve`, 'POST', {
        decision,
        via: 'web_portal',
      });
      onToast(
        decision === 'approved' ? '✓ Turn-Off Approved' : 'Kept Running',
        decision === 'approved'
          ? 'Non-priority equipment switched OFF in SQLite; autonomy recalculated.'
          : 'Equipment left ON.'
      );
      await onRefresh();
    } finally {
      setBusy(false);
    }
  };

  const handleAddEq = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!eqName.trim()) return;
    setBusy(true);
    try {
      await portalApi('/api/client/equipments', 'POST', {
        name: eqName,
        category: eqCat,
        power_kw: parseFloat(eqKw) || 1.0,
        is_vital: eqVital === '1',
      });
      setEqName('');
      onToast('✓ Equipment Saved', 'Added to SQLite and logged in traceability.');
      await onRefresh();
    } finally {
      setBusy(false);
    }
  };

  const toggleEq = async (id: number, isOn: boolean) => {
    await portalApi(`/api/client/equipments/${id}`, 'PATCH', { is_on: isOn });
    await onRefresh();
  };

  const toggleVital = async (id: number, isVital: boolean) => {
    await portalApi(`/api/client/equipments/${id}`, 'PATCH', { is_vital: isVital });
    await onRefresh();
  };

  const deleteEq = async (id: number) => {
    await portalApi(`/api/client/equipments/${id}`, 'DELETE');
    await onRefresh();
  };

  const handleGenerateInvoice = async () => {
    setBusy(true);
    try {
      const res = await portalApi<{
        invoice_number: string;
        invoice_url: string;
        dispatch?: { wa_link?: string };
      }>('/api/invoices/generate', 'POST');
      onToast(
        `📄 Invoice ${res.invoice_number} Generated`,
        'Printable PDF report + WhatsApp/Email dispatch ready.',
        res.invoice_url,
        c.viewPdfBtn
      );
      await onRefresh();
    } finally {
      setBusy(false);
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      await portalApi('/api/client/profile', 'POST', {
        phone_whatsapp: profPhone,
        pack_id: profPack,
        billing_cycle: profCycle,
      });
      onToast('✓ Profile Updated', 'WhatsApp number and subscription saved in SQLite.');
      await onRefresh();
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-light/12 bg-charcoal p-6 sm:flex-row sm:items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-mint/30 bg-navy px-3 py-1 font-mono text-[11px] text-mint">
            {packInfo.name} ({packInfo.tag}) · {u.city}
          </div>
          <h1 className="mt-2 font-display text-2xl font-bold text-light sm:text-3xl">
            {u.business_name}
          </h1>
          <p className="mt-1 font-mono text-xs text-muted">
            {u.full_name} · {u.email} · WhatsApp: {u.phone_whatsapp}
          </p>
        </div>

        <div className="rounded-xl border border-light/10 bg-navy px-4 py-2.5 font-mono text-xs text-energy">
          {smtpConfigured ? c.smtpActive : c.smtpDemo}
        </div>
      </div>

      {/* Sub-Navigation Tabs */}
      <div className="flex flex-wrap gap-2 rounded-2xl border border-light/12 bg-charcoal p-2 font-mono text-xs">
        {(
          [
            { id: 'live', label: c.tabs.live, badge: pendingApprovals.length },
            { id: 'notifs', label: c.tabs.notifs, badge: data.notifications.length },
            { id: 'invoices', label: c.tabs.invoices, badge: data.invoices.length },
            { id: 'ai', label: c.tabs.ai, badge: 0 },
            { id: 'trace', label: c.tabs.trace, badge: 0 },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 transition-colors cursor-pointer ${tab === item.id
              ? 'bg-energy font-bold text-navy'
              : 'text-muted hover:bg-navy hover:text-light'
              }`}
          >
            <span>{item.label}</span>
            {item.badge > 0 && (
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] tabular-nums ${tab === item.id ? 'bg-navy text-energy' : 'bg-slate text-mint'
                  }`}
              >
                {item.badge}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* TAB 1: LIVE & EQUIPMENTS */}
      {tab === 'live' && (
        <div className="space-y-6">
          {/* Status Banner + Scenario Controls */}
          <ElectricBorder
            color={isOutage ? '#F59E0B' : isSurge ? '#EF4444' : '#B6F36B'}
            speed={0.9}
            chaos={0.14}
            borderRadius={20}
            displacement={24}
            glowOpacity={0.2}
          >
            <div className="rounded-[19px] border border-light/15 bg-navy p-6">
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                <div>
                  <div
                    className={`font-display text-lg font-bold ${isOutage ? 'text-amber-300' : isSurge ? 'text-red-300' : 'text-energy'
                      }`}
                  >
                    {isOutage
                      ? c.bannerOutageTitle
                      : isSurge
                        ? c.bannerSurgeTitle
                        : c.bannerNormalTitle}
                  </div>
                  <p className="mt-1 text-xs text-light/80">
                    {isOutage
                      ? m.non_vital_on_kw > 0
                        ? `${m.non_vital_on_kw} kW non-vital load ON (+${m.autonomy_gain_if_shed_min} min gain available below)`
                        : 'Optimal: only vital circuits are running on LiFePO4 battery.'
                      : isSurge
                        ? c.bannerSurgeSub
                        : c.bannerNormalSub}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {!isOutage && (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => runScenario('outage')}
                      className="rounded-xl border border-amber-400/45 bg-amber-400/15 px-3.5 py-2 font-mono text-xs font-semibold text-amber-200 hover:bg-amber-400/25 cursor-pointer"
                    >
                      {c.btnOutage}
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => runScenario('surge')}
                    className="rounded-xl border border-red-400/40 bg-red-500/15 px-3.5 py-2 font-mono text-xs font-semibold text-red-200 hover:bg-red-500/25 cursor-pointer"
                  >
                    {c.btnSurge}
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => runScenario('ai-alert')}
                    className="rounded-xl border border-mint/40 bg-mint/15 px-3.5 py-2 font-mono text-xs font-semibold text-mint hover:bg-mint/25 cursor-pointer"
                  >
                    {c.btnAi}
                  </button>
                  {(isOutage || isSurge) && (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => runScenario('restore')}
                      className="rounded-xl bg-energy px-3.5 py-2 font-mono text-xs font-bold text-navy hover:bg-mint cursor-pointer"
                    >
                      {c.btnRestore}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </ElectricBorder>

          {/* 4 Live KPI Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-light/12 bg-charcoal p-5">
              <div className="font-mono text-[11px] text-muted">{c.kpis.load}</div>
              <div className="mt-2 font-mono text-3xl font-bold text-light tabular-nums">
                {m.total_kw.toFixed(1)} kW
              </div>
              <div className="mt-1 font-mono text-[11px] text-mint">
                Vital: {m.vital_kw.toFixed(1)} kW · Non-vital: {m.non_vital_on_kw.toFixed(1)} kW
              </div>
            </div>

            <div className="rounded-2xl border border-light/12 bg-charcoal p-5">
              <div className="font-mono text-[11px] text-muted">{c.kpis.battery}</div>
              <div className="mt-2 font-mono text-3xl font-bold text-mint tabular-nums">
                {Math.round(u.battery_pct)}%
              </div>
              <div className="mt-1 font-mono text-[11px] text-energy">
                {c.kpis.autonomyPrefix} {fmtMins(m.autonomy_now_min)}
              </div>
            </div>

            <div className="rounded-2xl border border-light/12 bg-charcoal p-5">
              <div className="font-mono text-[11px] text-muted">{c.kpis.protections}</div>
              <div className="mt-2 font-mono text-3xl font-bold text-light tabular-nums">
                {u.outages_bridged} / {u.surges_blocked}
              </div>
            </div>

            <div className="rounded-2xl border border-energy/30 bg-charcoal p-5">
              <div className="font-mono text-[11px] text-muted">{c.kpis.aiSavings}</div>
              <div className="mt-2 font-mono text-3xl font-bold text-energy tabular-nums">
                +{Math.round(u.ai_savings_dt)} DT
              </div>
            </div>
          </div>

          {/* Pending Approvals */}
          {pendingApprovals.length > 0 && (
            <div className="space-y-3 rounded-2xl border border-amber-400/40 bg-[#1B170D] p-6">
              <div className="font-display text-lg font-semibold text-amber-200">
                {c.approvalsTitle} ({pendingApprovals.length})
              </div>
              {pendingApprovals.map((app) => {
                const waNotif = data.notifications.find(
                  (n) => n.channel === 'whatsapp' && n.action_url?.includes(app.token)
                );
                return (
                  <div
                    key={app.id}
                    className="rounded-xl border border-amber-400/25 bg-navy p-4 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <strong className="text-sm text-light">{app.title}</strong>
                      <span className="rounded bg-amber-400/20 px-2 py-0.5 font-mono text-xs font-semibold text-amber-300">
                        +{app.estimated_autonomy_gain_min} min / +{Math.round(app.estimated_saving_dt)}{' '}
                        DT/mo
                      </span>
                    </div>
                    <p className="text-xs text-muted">
                      {app.target_equipment_names.join(', ')}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => resolveApproval(app.token, 'approved')}
                        className="rounded-lg bg-energy px-3.5 py-2 font-mono text-xs font-bold text-navy hover:bg-mint cursor-pointer"
                      >
                        {c.approveBtn}
                      </button>
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => resolveApproval(app.token, 'rejected')}
                        className="rounded-lg border border-light/20 bg-charcoal px-3.5 py-2 font-mono text-xs text-light hover:border-light/40 cursor-pointer"
                      >
                        {c.rejectBtn}
                      </button>
                      <a
                        href={`/approve/${app.token}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-mint/35 bg-charcoal px-3.5 py-2 font-mono text-xs text-mint hover:border-mint"
                      >
                        <span>{c.openTokenLink}</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                      {waNotif?.wa_link && (
                        <a
                          href={waNotif.wa_link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg border border-energy/35 bg-charcoal px-3.5 py-2 font-mono text-xs text-energy hover:border-energy"
                        >
                          <span>{c.openWhatsappLink}</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Equipments List + Add Form */}
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-light/12 bg-charcoal p-6 lg:col-span-7">
              <div className="flex items-center gap-2 font-display text-lg font-semibold text-light">
                <Activity className="h-5 w-5 text-energy" aria-hidden="true" />
                <span>{c.equipmentsTitle}</span>
              </div>
              <div className="mt-4 space-y-3">
                {data.equipments.map((eq) => (
                  <div
                    key={eq.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-light/10 bg-navy p-3.5"
                  >
                    <div>
                      <div className="text-sm font-semibold text-light">{eq.name}</div>
                      <div className="mt-1 flex flex-wrap items-center gap-2 font-mono text-[11px]">
                        <span className="text-muted">
                          {eq.category} · {Number(eq.power_kw).toFixed(1)} kW
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleVital(eq.id, !eq.is_vital)}
                          className={`rounded px-2 py-0.5 text-[10px] font-bold cursor-pointer ${eq.is_vital
                            ? 'bg-energy/15 text-energy border border-energy/35'
                            : 'bg-amber-400/15 text-amber-300 border border-amber-400/35'
                            }`}
                        >
                          {eq.is_vital ? c.vitalTag : c.nonVitalTag}
                        </button>
                        {!eq.is_on && (
                          <span className="rounded bg-slate px-2 py-0.5 text-[10px] text-muted">
                            {c.offTag}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => toggleEq(eq.id, !eq.is_on)}
                        className={`rounded-full px-3 py-1 font-mono text-xs font-bold cursor-pointer ${eq.is_on ? 'bg-energy text-navy' : 'bg-slate text-muted'
                          }`}
                      >
                        {eq.is_on ? 'ON' : 'OFF'}
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteEq(eq.id)}
                        aria-label={`Delete ${eq.name}`}
                        className="rounded-lg border border-red-400/25 bg-red-500/10 p-1.5 text-red-300 hover:bg-red-500/20 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <form
              onSubmit={handleAddEq}
              className="rounded-2xl border border-light/12 bg-charcoal p-6 space-y-4 lg:col-span-5"
            >
              <div className="flex items-center gap-2 font-display text-lg font-semibold text-light">
                <Plus className="h-5 w-5 text-mint" aria-hidden="true" />
                <span>{c.addEqTitle}</span>
              </div>

              <input
                type="text"
                required
                value={eqName}
                onChange={(e) => setEqName(e.target.value)}
                placeholder={c.eqNamePlaceholder}
                className="w-full rounded-xl border border-light/15 bg-navy px-3.5 py-2.5 text-sm text-light focus:outline-none focus:ring-2 focus:ring-energy"
              />

              <div className="grid gap-3 sm:grid-cols-2">
                <select
                  value={eqCat}
                  onChange={(e) => setEqCat(e.target.value)}
                  className="w-full rounded-xl border border-light/15 bg-navy px-3 py-2.5 text-sm text-light focus:outline-none focus:ring-2 focus:ring-energy"
                >
                  {['Froid', 'Caisse/IT', 'Cardio', 'Éclairage', 'Climatisation', 'Autre'].map(
                    (cat) => (
                      <option key={cat} value={cat} className="bg-navy text-light">
                        {cat}
                      </option>
                    )
                  )}
                </select>

                <label className="block text-xs">
                  <span className="sr-only">{c.eqPowerLabel}</span>
                  <input
                    type="number"
                    step="0.1"
                    min="0.1"
                    max="50"
                    value={eqKw}
                    onChange={(e) => setEqKw(e.target.value)}
                    placeholder={c.eqPowerLabel}
                    className="w-full rounded-xl border border-light/15 bg-navy px-3 py-2.5 font-mono text-sm text-light focus:outline-none focus:ring-2 focus:ring-energy"
                  />
                </label>
              </div>

              <label className="block text-xs">
                <span className="mb-1.5 block text-muted">{c.eqVitalLabel}</span>
                <select
                  value={eqVital}
                  onChange={(e) => setEqVital(e.target.value)}
                  className="w-full rounded-xl border border-light/15 bg-navy px-3 py-2.5 text-sm text-light focus:outline-none focus:ring-2 focus:ring-energy"
                >
                  <option value="1" className="bg-navy text-light">
                    {c.eqVitalOpt}
                  </option>
                  <option value="0" className="bg-navy text-light">
                    {c.eqNonVitalOpt}
                  </option>
                </select>
              </label>

              <button
                type="submit"
                disabled={busy}
                className="w-full rounded-xl bg-energy py-3 text-sm font-bold text-navy hover:bg-mint cursor-pointer"
              >
                {c.eqAddBtn}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* TAB 2: WHATSAPP & EMAIL NOTIFICATIONS */}
      {tab === 'notifs' && (
        <div className="rounded-2xl border border-light/12 bg-charcoal p-6 space-y-4">
          <div className="flex items-center gap-2 font-display text-xl font-semibold text-light">
            <MessageSquare className="h-5 w-5 text-mint" aria-hidden="true" />
            <span>{c.notifsTitle}</span>
          </div>
          {data.notifications.length === 0 ? (
            <p className="text-sm text-muted">{c.notifsEmpty}</p>
          ) : (
            <div className="space-y-3">
              {data.notifications.map((n) => (
                <div key={n.id} className="rounded-xl border border-light/10 bg-navy p-4 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${n.channel === 'whatsapp'
                          ? 'bg-mint/20 text-mint'
                          : 'bg-amber-400/20 text-amber-300'
                          }`}
                      >
                        {n.channel}
                      </span>
                      <strong className="text-sm text-light">{n.subject}</strong>
                    </div>
                    <span className="font-mono text-[10px] text-muted">
                      {n.created_at} · {n.recipient} ({n.delivery_status})
                    </span>
                  </div>
                  <p className="whitespace-pre-line text-xs leading-relaxed text-light/85">
                    {n.body}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {n.action_url && (
                      <a
                        href={n.action_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg bg-energy px-3 py-1.5 font-mono text-[11px] font-bold text-navy hover:bg-mint"
                      >
                        <span>{c.openTokenLink}</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                    {n.wa_link && (
                      <a
                        href={n.wa_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-mint/40 bg-charcoal px-3 py-1.5 font-mono text-[11px] text-mint hover:border-mint"
                      >
                        <span>{c.openWhatsappLink}</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: INVOICES & PDF */}
      {tab === 'invoices' && (
        <div className="rounded-2xl border border-light/12 bg-charcoal p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 font-display text-xl font-semibold text-light">
              <FileText className="h-5 w-5 text-energy" aria-hidden="true" />
              <span>{c.invoicesTitle}</span>
            </div>
            <button
              type="button"
              disabled={busy}
              onClick={handleGenerateInvoice}
              className="rounded-xl bg-energy px-4 py-2.5 text-xs font-bold text-navy hover:bg-mint cursor-pointer"
            >
              {c.generateInvoiceBtn}
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-xs">
              <thead>
                <tr className="border-b hairline-dark font-mono uppercase text-muted">
                  <th className="py-3 pr-4">N°</th>
                  <th className="py-3 pr-4">Period</th>
                  <th className="py-3 pr-4">Pack</th>
                  <th className="py-3 pr-4">TTC</th>
                  <th className="py-3 pr-4">Outages / Surges</th>
                  <th className="py-3 pr-4">AI Gain</th>
                  <th className="py-3">PDF</th>
                </tr>
              </thead>
              <tbody>
                {data.invoices.map((inv) => (
                  <tr key={inv.id} className="border-b border-light/5">
                    <td className="py-3 pr-4 font-mono font-bold text-light">
                      {inv.invoice_number}
                    </td>
                    <td className="py-3 pr-4 text-muted">{inv.period_label}</td>
                    <td className="py-3 pr-4 text-light/85">{inv.pack_name}</td>
                    <td className="py-3 pr-4 font-mono font-bold text-energy tabular-nums">
                      {Number(inv.amount_ttc).toFixed(2)} DT
                    </td>
                    <td className="py-3 pr-4 font-mono text-muted">
                      {inv.outages_bridged} / {inv.surges_blocked}
                    </td>
                    <td className="py-3 pr-4 font-mono font-semibold text-mint">
                      +{Math.round(inv.ai_savings_dt)} DT
                    </td>
                    <td className="py-3">
                      <a
                        href={`/invoice/${inv.id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-light/20 bg-navy px-2.5 py-1 font-mono text-[11px] text-light hover:border-energy"
                      >
                        <span>{c.viewPdfBtn}</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: DIMAAI & SUBSCRIPTION PROFILE */}
      {tab === 'ai' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-light/12 bg-charcoal p-6 space-y-5">
            <div className="flex items-center gap-2 font-display text-xl font-semibold text-light">
              <Bot className="h-5 w-5 text-energy" aria-hidden="true" />
              <span>{c.aiSimTitle}</span>
            </div>

            <label className="block text-xs">
              <span className="mb-1.5 flex justify-between text-light">
                <span>{c.aiBillLabel}</span>
                <span className="font-mono text-energy tabular-nums">{aiBill} DT</span>
              </span>
              <input
                type="range"
                min={300}
                max={6000}
                step={100}
                value={aiBill}
                onChange={(e) => setAiBill(Number(e.target.value))}
                className="w-full accent-[#B6F36B]"
              />
            </label>

            <label className="block text-xs">
              <span className="mb-1.5 flex justify-between text-light">
                <span>{c.aiDevicesLabel}</span>
                <span className="font-mono text-mint tabular-nums">{aiEqCount}</span>
              </span>
              <input
                type="range"
                min={1}
                max={12}
                value={aiEqCount}
                onChange={(e) => setAiEqCount(Number(e.target.value))}
                className="w-full accent-[#78F0B0]"
              />
            </label>

            <label className="block text-xs">
              <span className="mb-1.5 flex justify-between text-light">
                <span>{c.aiCutsLabel}</span>
                <span className="font-mono text-energy tabular-nums">{aiCuts}</span>
              </span>
              <input
                type="range"
                min={1}
                max={20}
                value={aiCuts}
                onChange={(e) => setAiCuts(Number(e.target.value))}
                className="w-full accent-[#B6F36B]"
              />
            </label>

            <div className="rounded-xl border border-energy/35 bg-navy p-5">
              <div className="text-xs text-muted">{c.aiAnnualLabel}</div>
              <div className="mt-1 font-mono text-3xl font-bold text-energy tabular-nums">
                {(aiBillSave + aiLossSave).toLocaleString()} DT / yr
              </div>
              <div className="mt-2 font-mono text-[11px] text-mint">
                AI Bill Optimization: {aiBillSave.toLocaleString()} DT + Avoided Losses:{' '}
                {aiLossSave.toLocaleString()} DT
              </div>
            </div>
          </div>

          <form
            onSubmit={handleUpdateProfile}
            className="rounded-2xl border border-light/12 bg-charcoal p-6 space-y-4"
          >
            <div className="flex items-center gap-2 font-display text-xl font-semibold text-light">
              <Shield className="h-5 w-5 text-mint" aria-hidden="true" />
              <span>{c.profileTitle}</span>
            </div>

            <label className="block text-xs">
              <span className="mb-1.5 block font-medium text-light">{c.profilePhone}</span>
              <input
                type="tel"
                value={profPhone}
                onChange={(e) => setProfPhone(e.target.value)}
                className="w-full rounded-xl border border-light/15 bg-navy px-3.5 py-2.5 font-mono text-sm text-light focus:outline-none focus:ring-2 focus:ring-energy"
              />
            </label>

            <label className="block text-xs">
              <span className="mb-1.5 block font-medium text-light">{c.profilePack}</span>
              <select
                value={profPack}
                onChange={(e) => setProfPack(e.target.value)}
                className="w-full rounded-xl border border-light/15 bg-navy px-3.5 py-2.5 text-sm text-light focus:outline-none focus:ring-2 focus:ring-energy"
              >
                {Object.values(packs).map((p) => (
                  <option key={p.id} value={p.id} className="bg-navy text-light">
                    {p.name} ({p.tag})
                  </option>
                ))}
              </select>
            </label>

            <label className="block text-xs">
              <span className="mb-1.5 block font-medium text-light">{c.profileCycle}</span>
              <select
                value={profCycle}
                onChange={(e) => setProfCycle(e.target.value as 'monthly' | 'annual')}
                className="w-full rounded-xl border border-light/15 bg-navy px-3.5 py-2.5 text-sm text-light focus:outline-none focus:ring-2 focus:ring-energy"
              >
                <option value="annual" className="bg-navy text-light">
                  {c.cycleAnnual}
                </option>
                <option value="monthly" className="bg-navy text-light">
                  {c.cycleMonthly}
                </option>
              </select>
            </label>

            <button
              type="submit"
              disabled={busy}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-energy py-3 text-sm font-bold text-navy hover:bg-mint cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>{c.profileSaveBtn}</span>
            </button>
          </form>
        </div>
      )}

      {/* TAB 5: TRACEABILITY AUDIT */}
      {tab === 'trace' && (
        <div className="rounded-2xl border border-light/12 bg-charcoal p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-xl font-semibold text-light">{c.traceTitle}</h3>
            <a
              href="/api/traceability/export"
              className="inline-flex items-center gap-2 rounded-xl border border-energy/40 bg-energy/10 px-4 py-2 font-mono text-xs font-semibold text-energy hover:bg-energy hover:text-navy"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{c.exportCsvBtn}</span>
            </a>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-xs">
              <thead>
                <tr className="border-b hairline-dark font-mono uppercase text-muted">
                  <th className="py-2.5 pr-4">Date</th>
                  <th className="py-2.5 pr-4">Event</th>
                  <th className="py-2.5 pr-4">Actor</th>
                  <th className="py-2.5 pr-4">Channel</th>
                  <th className="py-2.5">Summary</th>
                </tr>
              </thead>
              <tbody>
                {data.traceability.map((log) => (
                  <tr key={log.id} className="border-b border-light/5">
                    <td className="py-2.5 pr-4 font-mono text-[11px] text-muted whitespace-nowrap">
                      {log.created_at}
                    </td>
                    <td className="py-2.5 pr-4">
                      <span className="rounded bg-mint/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-mint">
                        {log.event_type}
                      </span>
                    </td>
                    <td className="py-2.5 pr-4 text-light/85">
                      {log.actor_email}{' '}
                      <span className="text-muted">({log.actor_role})</span>
                    </td>
                    <td className="py-2.5 pr-4 font-mono text-[11px] text-muted">
                      {log.channel}
                    </td>
                    <td className="py-2.5 text-light/90">{log.summary}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

