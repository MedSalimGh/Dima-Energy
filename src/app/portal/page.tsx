'use client';

import React, { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  AlertTriangle,
  ArrowLeft,
  ExternalLink,
  LogOut,
  RefreshCw,
  Shield,
  Type,
  X,
} from 'lucide-react';
import { useLocale } from '@/i18n/LocaleContext';
import { portalCopy } from '@/i18n/portalCopy';
import { portalApi } from '@/lib/portalApi';
import type {
  AdminOverviewPayload,
  ClientDashboardPayload,
  PortalPackInfo,
  PortalUser,
} from '@/lib/portalTypes';
import DimaLogo from '@/components/ui/DimaLogo';
import PortalAuthView from '@/components/portal/PortalAuthView';
import ClientPortalView from '@/components/portal/ClientPortalView';
import AdminPortalView from '@/components/portal/AdminPortalView';

interface ToastMessage {
  id: number;
  title: string;
  msg: string;
  linkUrl?: string;
  linkLabel?: string;
}

const DEMO_CREDENTIALS: Record<
  string,
  { email: string; password: string; role: 'client' | 'admin' }
> = {
  dammak: { email: 'dammak@sfax.tn', password: 'client123', role: 'client' },
  omega: { email: 'omega@sfax.tn', password: 'client123', role: 'client' },
  borjdhiafa: { email: 'borjdhiafa@sfax.tn', password: 'client123', role: 'client' },
  admin: { email: 'admin@dimaenergy.tn', password: 'admin123', role: 'admin' },
};

function PortalInner() {
  const { locale, setLocale } = useLocale();
  const copy = portalCopy[locale];
  const searchParams = useSearchParams();
  const demoParam = searchParams.get('demo');
  const modeParam = searchParams.get('mode');

  const [loadingInit, setLoadingInit] = useState(true);
  const [backendOffline, setBackendOffline] = useState(false);
  const [user, setUser] = useState<PortalUser | null>(null);
  const [packs, setPacks] = useState<Record<string, PortalPackInfo>>({});
  const [smtpConfigured, setSmtpConfigured] = useState(false);
  const [clientData, setClientData] = useState<ClientDashboardPayload | null>(null);
  const [adminData, setAdminData] = useState<AdminOverviewPayload | null>(null);
  const [largeText, setLargeText] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const handledDemoRef = useRef<string | null>(null);
  const toastIdRef = useRef(1);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.style.fontSize = largeText ? '18px' : '';
    return () => {
      document.documentElement.style.fontSize = '';
    };
  }, [largeText]);

  const pushToast = useCallback(
    (title: string, msg: string, linkUrl?: string, linkLabel?: string) => {
      const id = toastIdRef.current++;
      setToasts((prev) => [...prev.slice(-3), { id, title, msg, linkUrl, linkLabel }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 7500);
    },
    []
  );

  const loadRoleData = useCallback(async (targetUser?: PortalUser | null) => {
    const active = targetUser;
    if (!active) return;
    if (active.role === 'admin') {
      const overview = await portalApi<AdminOverviewPayload>('/api/admin/overview');
      setAdminData(overview);
      setClientData(null);
      setUser(overview.admin);
    } else {
      const dash = await portalApi<ClientDashboardPayload>('/api/client/dashboard');
      setClientData(dash);
      setAdminData(null);
      setUser(dash.user);
    }
  }, []);

  const bootstrap = useCallback(async () => {
    setLoadingInit(true);
    setBackendOffline(false);
    try {
      const me = await portalApi<{
        user: PortalUser | null;
        packs: Record<string, PortalPackInfo>;
        smtp_configured: boolean;
      }>('/api/me');

      setPacks(me.packs || {});
      setSmtpConfigured(Boolean(me.smtp_configured));

      let activeUser = me.user;

      if (demoParam && DEMO_CREDENTIALS[demoParam] && handledDemoRef.current !== demoParam) {
        handledDemoRef.current = demoParam;
        const creds = DEMO_CREDENTIALS[demoParam];
        if (!activeUser || activeUser.email !== creds.email) {
          const loginRes = await portalApi<{ user: PortalUser }>(
            '/api/auth/login',
            'POST',
            creds
          );
          activeUser = loginRes.user;
        }
      }

      setUser(activeUser);
      if (activeUser) {
        await loadRoleData(activeUser);
      } else {
        setClientData(null);
        setAdminData(null);
      }
    } catch {
      setBackendOffline(true);
    } finally {
      setLoadingInit(false);
    }
  }, [demoParam, loadRoleData]);

  useEffect(() => {
    void bootstrap();
  }, [bootstrap]);

  const handleRefresh = useCallback(async () => {
    if (!user) {
      await bootstrap();
      return;
    }
    try {
      await loadRoleData(user);
    } catch (err) {
      pushToast('Sync Warning', err instanceof Error ? err.message : 'Unable to refresh state');
    }
  }, [bootstrap, loadRoleData, pushToast, user]);

  const handleAuthSuccess = async (loggedUser: PortalUser, toastMsg?: string) => {
    setUser(loggedUser);
    if (toastMsg) {
      pushToast('DimaEnergy Portal', toastMsg);
    }
    try {
      await loadRoleData(loggedUser);
    } catch (err) {
      pushToast('Portal Load Error', err instanceof Error ? err.message : 'Failed to load workspace');
    }
  };

  const handleLogout = async () => {
    try {
      await portalApi('/api/auth/logout', 'POST');
    } catch {
      // Ignore transient errors on logout
    }
    setUser(null);
    setClientData(null);
    setAdminData(null);
    if (typeof window !== 'undefined' && window.location.search.includes('demo=')) {
      window.history.replaceState({}, '', '/portal');
    }
  };

  const roleBadgeLabel =
    user?.role === 'admin'
      ? copy.shell.roleAdmin
      : user?.role === 'client'
        ? copy.shell.roleClient
        : copy.shell.rolePublic;

  return (
    <div className="min-h-screen bg-navy text-light">
      {/* Top Portal Shell Bar */}
      <header className="sticky top-0 z-40 border-b hairline-dark bg-navy/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-3 px-4 md:px-10">
          <div className="flex items-center gap-3 sm:gap-4">
            <Link href="/" aria-label="DimaEnergy Home" className="shrink-0">
              <DimaLogo size="sm" />
            </Link>

            <Link
              href="/"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-light/15 bg-charcoal px-2.5 py-1.5 font-mono text-[11px] font-medium text-light/85 transition-colors hover:border-mint/50 hover:text-mint"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copy.shell.backToSite}</span>
            </Link>

            <span
              className={`hidden md:inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-semibold ${user?.role === 'admin'
                ? 'border border-energy/45 bg-energy/15 text-energy'
                : user?.role === 'client'
                  ? 'border border-mint/45 bg-mint/10 text-mint'
                  : 'border border-light/15 bg-charcoal text-muted'
                }`}
            >
              <Shield className="h-3 w-3" aria-hidden="true" />
              <span>{roleBadgeLabel}</span>
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5">
            {user && (
              <span className="hidden lg:inline-block max-w-[200px] truncate font-mono text-xs text-light/80">
                {user.business_name || user.full_name}
              </span>
            )}

            {/* A+ Accessibility Text Toggle */}
            <button
              type="button"
              onClick={() => setLargeText((v) => !v)}
              aria-pressed={largeText}
              title={copy.shell.largeText}
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-semibold transition-colors cursor-pointer ${largeText
                ? 'border-energy bg-energy text-navy'
                : 'border-light/15 bg-charcoal text-light/80 hover:border-mint/50'
                }`}
            >
              <Type className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copy.shell.largeText}</span>
            </button>

            {/* EN | FR Switcher */}
            <div
              className="flex items-center rounded-lg border border-light/15 bg-charcoal p-0.5 font-mono text-[11px]"
              role="group"
              aria-label="Language"
            >
              <button
                type="button"
                onClick={() => setLocale('en')}
                className={`rounded-md px-2 py-1 font-semibold transition-colors cursor-pointer ${locale === 'en' ? 'bg-energy text-navy' : 'text-muted hover:text-light'
                  }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLocale('fr')}
                className={`rounded-md px-2 py-1 font-semibold transition-colors cursor-pointer ${locale === 'fr' ? 'bg-energy text-navy' : 'text-muted hover:text-light'
                  }`}
              >
                FR
              </button>
            </div>

            {user && (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/35 bg-rose-950/30 px-2.5 py-1.5 font-mono text-[11px] font-semibold text-rose-200 transition-colors hover:border-rose-400 hover:bg-rose-950/60 cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">{copy.shell.logout}</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-[1360px] px-4 py-8 md:px-10 md:py-10">
        {backendOffline && (
          <div className="mb-6 flex flex-col justify-between gap-4 rounded-2xl border border-amber-400/45 bg-amber-950/40 p-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" aria-hidden="true" />
              <div>
                <div className="font-display text-base font-semibold text-amber-200">
                  {copy.shell.backendOfflineTitle}
                </div>
                <p className="mt-1 font-mono text-xs text-amber-100/80">
                  {copy.shell.backendOfflineHint}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => void bootstrap()}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-amber-300 px-4 py-2 font-mono text-xs font-bold text-navy transition-colors hover:bg-amber-200 cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Retry</span>
            </button>
          </div>
        )}

        {loadingInit ? (
          <div className="grid gap-5 md:grid-cols-2">
            <div className="h-64 animate-pulse rounded-2xl border border-light/10 bg-charcoal" />
            <div className="h-64 animate-pulse rounded-2xl border border-light/10 bg-charcoal" />
          </div>
        ) : !user ? (
          <PortalAuthView
            initialMode={modeParam === 'signup' ? 'signup' : 'login'}
            packs={packs}
            onSuccess={(u, msg) => void handleAuthSuccess(u, msg)}
          />
        ) : user.role === 'admin' && adminData ? (
          <AdminPortalView
            data={adminData}
            onRefresh={handleRefresh}
            onToast={pushToast}
          />
        ) : clientData ? (
          <ClientPortalView
            data={clientData}
            packs={packs}
            smtpConfigured={smtpConfigured}
            onRefresh={handleRefresh}
            onToast={pushToast}
          />
        ) : (
          <div className="h-64 animate-pulse rounded-2xl border border-light/10 bg-charcoal" />
        )}
      </main>

      {/* Live Notification Toast Stack */}
      {toasts.length > 0 && (
        <div
          className="fixed bottom-4 right-4 z-50 flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-2.5"
          aria-live="polite"
        >
          {toasts.map((toast) => (
            <div
              key={toast.id}
              className="rounded-2xl border border-energy/45 bg-charcoal/95 p-4 shadow-2xl backdrop-blur-md"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="font-display text-sm font-semibold text-energy">
                  {toast.title}
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setToasts((prev) => prev.filter((item) => item.id !== toast.id))
                  }
                  aria-label="Close notification"
                  className="rounded-md p-0.5 text-muted hover:text-light cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-light/85">{toast.msg}</p>
              {toast.linkUrl && (
                <a
                  href={toast.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-energy px-3 py-1.5 font-mono text-[11px] font-bold text-navy hover:bg-mint"
                >
                  <span>{toast.linkLabel || 'Open'}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function PortalPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-navy font-mono text-xs text-energy">
          Loading DimaEnergy Portal...
        </div>
      }
    >
      <PortalInner />
    </Suspense>
  );
}

