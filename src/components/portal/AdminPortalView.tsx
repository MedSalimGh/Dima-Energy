'use client';

import React, { useState } from 'react';
import { Download, ExternalLink, Shield } from 'lucide-react';
import { useLocale } from '@/i18n/LocaleContext';
import { portalCopy } from '@/i18n/portalCopy';
import { portalApi } from '@/lib/portalApi';
import type { AdminOverviewPayload } from '@/lib/portalTypes';

interface AdminPortalViewProps {
  data: AdminOverviewPayload;
  onRefresh: () => Promise<void>;
  onToast: (title: string, msg: string, linkUrl?: string, linkLabel?: string) => void;
}

export default function AdminPortalView({
  data,
  onRefresh,
  onToast,
}: AdminPortalViewProps) {
  const { locale } = useLocale();
  const a = portalCopy[locale].admin;

  const [tab, setTab] = useState<'fleet' | 'billing' | 'trace'>('fleet');
  const [busyId, setBusyId] = useState<number | null>(null);

  const runAdminAction = async (
    clientId: number,
    action: 'outage' | 'ai_alert' | 'send_invoice' | 'restore'
  ) => {
    setBusyId(clientId);
    try {
      const res = await portalApi<{ dispatch?: { wa_link?: string }; invoice_url?: string }>(
        `/api/admin/clients/${clientId}/action`,
        'POST',
        { action }
      );
      onToast(
        `🛡️ Admin Action: ${action}`,
        `Client #${clientId} updated in SQLite & notification dispatched.`,
        res.invoice_url || res.dispatch?.wa_link,
        res.invoice_url ? 'Open PDF' : 'Open WhatsApp'
      );
      await onRefresh();
    } catch (err) {
      onToast('Error', err instanceof Error ? err.message : 'Action failed');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* KPI Header */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-light/12 bg-charcoal p-5">
          <div className="font-mono text-[11px] text-muted">{a.kpis.clients}</div>
          <div className="mt-2 font-mono text-3xl font-bold text-light tabular-nums">
            {data.kpis.total_clients}
          </div>
        </div>
        <div className="rounded-2xl border border-energy/35 bg-charcoal p-5">
          <div className="font-mono text-[11px] text-muted">{a.kpis.mrr}</div>
          <div className="mt-2 font-mono text-3xl font-bold text-energy tabular-nums">
            {Number(data.kpis.mrr_dt).toLocaleString()} DT
          </div>
        </div>
        <div className="rounded-2xl border border-light/12 bg-charcoal p-5">
          <div className="font-mono text-[11px] text-muted">{a.kpis.outages}</div>
          <div className="mt-2 font-mono text-3xl font-bold text-mint tabular-nums">
            {data.kpis.active_outages} / {data.kpis.pending_approvals}
          </div>
        </div>
        <div className="rounded-2xl border border-light/12 bg-charcoal p-5">
          <div className="font-mono text-[11px] text-muted">{a.kpis.surges}</div>
          <div className="mt-2 font-mono text-3xl font-bold text-light tabular-nums">
            {data.kpis.total_surges_blocked}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 rounded-2xl border border-light/12 bg-charcoal p-2 font-mono text-xs">
        {(
          [
            { id: 'fleet', label: a.tabs.fleet },
            { id: 'billing', label: a.tabs.billing },
            { id: 'trace', label: a.tabs.trace },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`rounded-xl px-4 py-2 transition-colors cursor-pointer ${tab === item.id
              ? 'bg-energy font-bold text-navy'
              : 'text-muted hover:bg-navy hover:text-light'
              }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* TAB 1: FLEET */}
      {tab === 'fleet' && (
        <div className="rounded-2xl border border-light/12 bg-charcoal p-6 space-y-4">
          <div className="flex items-center gap-2 font-display text-xl font-semibold text-light">
            <Shield className="h-5 w-5 text-energy" aria-hidden="true" />
            <span>{a.fleetTitle}</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-xs">
              <thead>
                <tr className="border-b hairline-dark font-mono uppercase text-muted">
                  <th className="py-3 pr-4">Establishment</th>
                  <th className="py-3 pr-4">Pack & MRR</th>
                  <th className="py-3 pr-4">Grid</th>
                  <th className="py-3 pr-4">Battery / Load</th>
                  <th className="py-3 pr-4">Contact</th>
                  <th className="py-3">Remote Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.clients.map((c) => (
                  <tr key={c.id} className="border-b border-light/5">
                    <td className="py-3.5 pr-4">
                      <div className="font-semibold text-light">{c.business_name}</div>
                      <div className="font-mono text-[10px] text-muted">
                        {c.business_type} · {c.city}
                      </div>
                    </td>
                    <td className="py-3.5 pr-4">
                      <div className="font-semibold text-mint">{c.pack_label}</div>
                      <div className="font-mono text-[10px] text-muted">{c.mrr_dt} DT/mo</div>
                    </td>
                    <td className="py-3.5 pr-4">
                      <span
                        className={`rounded px-2 py-0.5 font-mono text-[10px] font-bold ${c.grid_status === 'outage'
                          ? 'bg-amber-400/20 text-amber-300'
                          : 'bg-energy/15 text-energy'
                          }`}
                      >
                        {c.grid_status === 'outage' ? '⚡ BACKUP' : '✓ NORMAL'}
                      </span>
                    </td>
                    <td className="py-3.5 pr-4 font-mono">
                      <div className="text-light">
                        {Math.round(c.battery_pct)}% · {c.metrics.total_kw} kW
                      </div>
                      <div className="text-[10px] text-muted">{c.equipment_count} eq.</div>
                    </td>
                    <td className="py-3.5 pr-4 font-mono text-[11px] text-muted">
                      <div>{c.email}</div>
                      <div>{c.phone_whatsapp}</div>
                    </td>
                    <td className="py-3.5">
                      <div className="flex flex-wrap gap-1.5">
                        <button
                          type="button"
                          disabled={busyId === c.id}
                          onClick={() => runAdminAction(c.id, 'outage')}
                          className="rounded-lg border border-red-400/35 bg-red-500/15 px-2.5 py-1 font-mono text-[11px] text-red-200 hover:bg-red-500/25 cursor-pointer"
                        >
                          {a.actions.outage}
                        </button>
                        <button
                          type="button"
                          disabled={busyId === c.id}
                          onClick={() => runAdminAction(c.id, 'ai_alert')}
                          className="rounded-lg border border-amber-400/35 bg-amber-400/15 px-2.5 py-1 font-mono text-[11px] text-amber-200 hover:bg-amber-400/25 cursor-pointer"
                        >
                          {a.actions.ai}
                        </button>
                        <button
                          type="button"
                          disabled={busyId === c.id}
                          onClick={() => runAdminAction(c.id, 'send_invoice')}
                          className="rounded-lg bg-energy px-2.5 py-1 font-mono text-[11px] font-bold text-navy hover:bg-mint cursor-pointer"
                        >
                          {a.actions.invoice}
                        </button>
                        {c.grid_status !== 'normal' && (
                          <button
                            type="button"
                            disabled={busyId === c.id}
                            onClick={() => runAdminAction(c.id, 'restore')}
                            className="rounded-lg border border-light/25 bg-navy px-2.5 py-1 font-mono text-[11px] text-light hover:border-mint cursor-pointer"
                          >
                            {a.actions.restore}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: INVOICES & DISPATCHES */}
      {tab === 'billing' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-light/12 bg-charcoal p-6 space-y-4">
            <h3 className="font-display text-lg font-semibold text-light">{a.invoicesTitle}</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b hairline-dark font-mono uppercase text-muted">
                    <th className="py-2 pr-3">N°</th>
                    <th className="py-2 pr-3">Client</th>
                    <th className="py-2 pr-3">TTC</th>
                    <th className="py-2">PDF</th>
                  </tr>
                </thead>
                <tbody>
                  {data.invoices.map((inv) => (
                    <tr key={inv.id} className="border-b border-light/5">
                      <td className="py-2.5 pr-3 font-mono font-bold text-light">
                        {inv.invoice_number}
                      </td>
                      <td className="py-2.5 pr-3 text-light/85">{inv.business_name}</td>
                      <td className="py-2.5 pr-3 font-mono text-energy">
                        {Number(inv.amount_ttc).toFixed(2)} DT
                      </td>
                      <td className="py-2.5">
                        <a
                          href={`/invoice/${inv.id}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded border border-light/20 bg-navy px-2 py-0.5 font-mono text-[10px] text-mint hover:border-mint"
                        >
                          <span>PDF</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-2xl border border-light/12 bg-charcoal p-6 space-y-4">
            <h3 className="font-display text-lg font-semibold text-light">{a.dispatchesTitle}</h3>
            <div className="space-y-2.5 max-h-[420px] overflow-y-auto">
              {data.notifications.slice(0, 14).map((n) => (
                <div key={n.id} className="rounded-xl border border-light/10 bg-navy p-3 text-xs">
                  <div className="flex flex-wrap justify-between gap-2">
                    <strong className="text-light">
                      {n.channel.toUpperCase()} · {n.business_name}
                    </strong>
                    <span className="font-mono text-[10px] text-muted">{n.created_at}</span>
                  </div>
                  <div className="mt-1 text-light/80">{n.subject}</div>
                  <div className="mt-0.5 font-mono text-[10px] text-mint">
                    {n.recipient} ({n.delivery_status})
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: GLOBAL TRACEABILITY */}
      {tab === 'trace' && (
        <div className="rounded-2xl border border-light/12 bg-charcoal p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-xl font-semibold text-light">{a.traceTitle}</h3>
            <a
              href="/api/traceability/export"
              className="inline-flex items-center gap-2 rounded-xl border border-energy/40 bg-energy/10 px-4 py-2 font-mono text-xs font-semibold text-energy hover:bg-energy hover:text-navy"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{a.exportCsvBtn}</span>
            </a>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-xs">
              <thead>
                <tr className="border-b hairline-dark font-mono uppercase text-muted">
                  <th className="py-2.5 pr-4">Date</th>
                  <th className="py-2.5 pr-4">Client ID</th>
                  <th className="py-2.5 pr-4">Actor</th>
                  <th className="py-2.5 pr-4">Event</th>
                  <th className="py-2.5 pr-4">Channel</th>
                  <th className="py-2.5">Summary</th>
                </tr>
              </thead>
              <tbody>
                {data.traceability.map((l) => (
                  <tr key={l.id} className="border-b border-light/5">
                    <td className="py-2.5 pr-4 font-mono text-[11px] text-muted whitespace-nowrap">
                      {l.created_at}
                    </td>
                    <td className="py-2.5 pr-4 font-mono text-muted">#{l.user_id || '—'}</td>
                    <td className="py-2.5 pr-4 text-light/85">
                      {l.actor_email} <span className="text-muted">({l.actor_role})</span>
                    </td>
                    <td className="py-2.5 pr-4">
                      <span className="rounded bg-energy/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-energy">
                        {l.event_type}
                      </span>
                    </td>
                    <td className="py-2.5 pr-4 font-mono text-[11px] text-muted">{l.channel}</td>
                    <td className="py-2.5 text-light/90">{l.summary}</td>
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

