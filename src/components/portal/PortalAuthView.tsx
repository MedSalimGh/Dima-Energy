'use client';

import React, { useState } from 'react';
import { Shield, Zap, ArrowRight } from 'lucide-react';
import { useLocale } from '@/i18n/LocaleContext';
import { portalCopy } from '@/i18n/portalCopy';
import { portalApi } from '@/lib/portalApi';
import type { PortalPackInfo, PortalUser } from '@/lib/portalTypes';
import ElectricBorder from '@/components/ui/ElectricBorder';

interface PortalAuthViewProps {
  initialMode?: 'login' | 'signup';
  packs: Record<string, PortalPackInfo>;
  onSuccess: (user: PortalUser, toastMsg?: string) => void;
}

export default function PortalAuthView({
  initialMode = 'login',
  packs,
  onSuccess,
}: PortalAuthViewProps) {
  const { locale } = useLocale();
  const copy = portalCopy[locale].auth;

  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [clientErr, setClientErr] = useState<string | null>(null);
  const [adminErr, setAdminErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Client Login
  const [clEmail, setClEmail] = useState('');
  const [clPass, setClPass] = useState('');

  // Client Signup
  const [suName, setSuName] = useState('');
  const [suBiz, setSuBiz] = useState('');
  const [suType, setSuType] = useState('Pâtisserie / Restaurant');
  const [suCity, setSuCity] = useState('Sfax');
  const [suEmail, setSuEmail] = useState('');
  const [suPhone, setSuPhone] = useState('');
  const [suPack, setSuPack] = useState('pro');
  const [suPass, setSuPass] = useState('');

  // Admin Login
  const [adEmail, setAdEmail] = useState('');
  const [adPass, setAdPass] = useState('');

  const handleClientLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setClientErr(null);
    setLoading(true);
    try {
      const res = await portalApi<{ user: PortalUser }>('/api/auth/login', 'POST', {
        email: clEmail,
        password: clPass,
        role: 'client',
      });
      onSuccess(res.user);
    } catch (err) {
      setClientErr(err instanceof Error ? err.message : 'Login error');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickClient = async (email: string) => {
    setClientErr(null);
    setLoading(true);
    try {
      const res = await portalApi<{ user: PortalUser }>('/api/auth/login', 'POST', {
        email,
        password: 'client123',
        role: 'client',
      });
      onSuccess(res.user);
    } catch (err) {
      setClientErr(err instanceof Error ? err.message : 'Login error');
    } finally {
      setLoading(false);
    }
  };

  const handleClientSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setClientErr(null);
    setLoading(true);
    try {
      const res = await portalApi<{ user: PortalUser }>('/api/auth/register', 'POST', {
        full_name: suName,
        business_name: suBiz,
        business_type: suType,
        city: suCity,
        email: suEmail,
        phone_whatsapp: suPhone,
        pack_id: suPack,
        password: suPass,
      });
      onSuccess(
        res.user,
        locale === 'fr'
          ? `Compte créé pour ${res.user.business_name} dans SQLite.`
          : `Account created for ${res.user.business_name} in SQLite.`
      );
    } catch (err) {
      setClientErr(err instanceof Error ? err.message : 'Signup error');
    } finally {
      setLoading(false);
    }
  };

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAdminErr(null);
    setLoading(true);
    try {
      const res = await portalApi<{ user: PortalUser }>('/api/auth/login', 'POST', {
        email: adEmail,
        password: adPass,
        role: 'admin',
      });
      onSuccess(res.user);
    } catch (err) {
      setAdminErr(err instanceof Error ? err.message : 'Admin login error');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickAdmin = async () => {
    setAdminErr(null);
    setLoading(true);
    try {
      const res = await portalApi<{ user: PortalUser }>('/api/auth/login', 'POST', {
        email: 'admin@dimaenergy.tn',
        password: 'admin123',
        role: 'admin',
      });
      onSuccess(res.user);
    } catch (err) {
      setAdminErr(err instanceof Error ? err.message : 'Admin login error');
    } finally {
      setLoading(false);
    }
  };

  const packList = Object.values(packs);

  return (
    <div className="mx-auto grid max-w-[1160px] gap-8 lg:grid-cols-12">
      {/* Left: Client Auth Card */}
      <div className="lg:col-span-7">
        <ElectricBorder
          color="#78F0B0"
          speed={0.85}
          chaos={0.13}
          borderRadius={22}
          displacement={26}
          glowOpacity={0.22}
        >
          <div className="rounded-[21px] border border-light/15 bg-charcoal p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 font-display text-xl font-bold text-light">
                <Zap className="h-5 w-5 text-energy" aria-hidden="true" />
                <span>{copy.clientTitle}</span>
              </div>

              <div className="inline-flex rounded-xl border border-light/15 bg-navy p-1 font-mono text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setClientErr(null);
                  }}
                  className={`rounded-lg px-3 py-1.5 transition-colors cursor-pointer ${mode === 'login' ? 'bg-energy font-bold text-navy' : 'text-muted hover:text-light'
                    }`}
                >
                  {copy.tabLogin}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('signup');
                    setClientErr(null);
                  }}
                  className={`rounded-lg px-3 py-1.5 transition-colors cursor-pointer ${mode === 'signup' ? 'bg-energy font-bold text-navy' : 'text-muted hover:text-light'
                    }`}
                >
                  {copy.tabSignup}
                </button>
              </div>
            </div>

            {clientErr && (
              <div className="mt-4 rounded-xl border border-red-400/40 bg-red-500/15 px-4 py-2.5 text-xs text-red-200">
                {clientErr}
              </div>
            )}

            {mode === 'login' ? (
              <form onSubmit={handleClientLogin} className="mt-6 space-y-4">
                <label className="block text-xs">
                  <span className="mb-1.5 block font-medium text-light">{copy.emailLabel}</span>
                  <input
                    type="email"
                    required
                    value={clEmail}
                    onChange={(e) => setClEmail(e.target.value)}
                    placeholder="dammak@sfax.tn…"
                    className="w-full rounded-xl border border-light/15 bg-navy px-3.5 py-2.5 text-sm text-light focus:outline-none focus:ring-2 focus:ring-energy"
                  />
                </label>

                <label className="block text-xs">
                  <span className="mb-1.5 block font-medium text-light">{copy.passwordLabel}</span>
                  <input
                    type="password"
                    required
                    value={clPass}
                    onChange={(e) => setClPass(e.target.value)}
                    placeholder="client123…"
                    className="w-full rounded-xl border border-light/15 bg-navy px-3.5 py-2.5 text-sm text-light focus:outline-none focus:ring-2 focus:ring-energy"
                  />
                </label>

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-energy px-5 py-3 text-sm font-bold text-navy transition-colors hover:bg-mint disabled:opacity-60 cursor-pointer"
                >
                  <span>{copy.loginClientBtn}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <div className="border-t border-light/10 pt-5">
                  <div className="mb-3 font-mono text-[11px] text-mint">{copy.quickDemoTitle}</div>
                  <div className="grid gap-2 sm:grid-cols-3">
                    {[
                      { email: 'dammak@sfax.tn', label: 'Pâtisserie Dammak' },
                      { email: 'omega@sfax.tn', label: 'Salle Omega' },
                      { email: 'borjdhiafa@sfax.tn', label: 'Hôtel Borj Dhiafa' },
                    ].map((demo) => (
                      <button
                        key={demo.email}
                        type="button"
                        disabled={loading}
                        onClick={() => handleQuickClient(demo.email)}
                        className="rounded-xl border border-light/15 bg-navy px-3 py-2 text-left text-xs transition-colors hover:border-energy hover:text-energy cursor-pointer"
                      >
                        <div className="font-semibold text-light">{demo.label}</div>
                        <div className="font-mono text-[10px] text-muted">{demo.email}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </form>
            ) : (
              <form onSubmit={handleClientSignup} className="mt-6 space-y-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block text-xs">
                    <span className="mb-1 block font-medium text-light">
                      {copy.signupFields.fullName}
                    </span>
                    <input
                      type="text"
                      required
                      value={suName}
                      onChange={(e) => setSuName(e.target.value)}
                      className="w-full rounded-xl border border-light/15 bg-navy px-3 py-2 text-sm text-light focus:outline-none focus:ring-2 focus:ring-energy"
                    />
                  </label>
                  <label className="block text-xs">
                    <span className="mb-1 block font-medium text-light">
                      {copy.signupFields.businessName} *
                    </span>
                    <input
                      type="text"
                      required
                      value={suBiz}
                      onChange={(e) => setSuBiz(e.target.value)}
                      className="w-full rounded-xl border border-light/15 bg-navy px-3 py-2 text-sm text-light focus:outline-none focus:ring-2 focus:ring-energy"
                    />
                  </label>
                  <label className="block text-xs">
                    <span className="mb-1 block font-medium text-light">
                      {copy.signupFields.businessType}
                    </span>
                    <select
                      value={suType}
                      onChange={(e) => setSuType(e.target.value)}
                      className="w-full rounded-xl border border-light/15 bg-navy px-3 py-2 text-sm text-light focus:outline-none focus:ring-2 focus:ring-energy"
                    >
                      <option value="Pâtisserie / Restaurant" className="bg-navy text-light">
                        Pâtisserie / Restaurant
                      </option>
                      <option value="Salle de sport" className="bg-navy text-light">
                        Salle de sport
                      </option>
                      <option value="Hôtel urbain" className="bg-navy text-light">
                        Hôtel urbain
                      </option>
                      <option value="Autre commerce" className="bg-navy text-light">
                        Autre commerce
                      </option>
                    </select>
                  </label>
                  <label className="block text-xs">
                    <span className="mb-1 block font-medium text-light">
                      {copy.signupFields.city}
                    </span>
                    <input
                      type="text"
                      value={suCity}
                      onChange={(e) => setSuCity(e.target.value)}
                      className="w-full rounded-xl border border-light/15 bg-navy px-3 py-2 text-sm text-light focus:outline-none focus:ring-2 focus:ring-energy"
                    />
                  </label>
                  <label className="block text-xs">
                    <span className="mb-1 block font-medium text-light">{copy.emailLabel} *</span>
                    <input
                      type="email"
                      required
                      value={suEmail}
                      onChange={(e) => setSuEmail(e.target.value)}
                      className="w-full rounded-xl border border-light/15 bg-navy px-3 py-2 text-sm text-light focus:outline-none focus:ring-2 focus:ring-energy"
                    />
                  </label>
                  <label className="block text-xs">
                    <span className="mb-1 block font-medium text-light">
                      {copy.signupFields.phone}
                    </span>
                    <input
                      type="tel"
                      value={suPhone}
                      onChange={(e) => setSuPhone(e.target.value)}
                      placeholder="+216 22 XXX XXX"
                      className="w-full rounded-xl border border-light/15 bg-navy px-3 py-2 text-sm text-light focus:outline-none focus:ring-2 focus:ring-energy"
                    />
                  </label>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block text-xs">
                    <span className="mb-1 block font-medium text-light">
                      {copy.signupFields.pack}
                    </span>
                    <select
                      value={suPack}
                      onChange={(e) => setSuPack(e.target.value)}
                      className="w-full rounded-xl border border-light/15 bg-navy px-3 py-2 text-sm text-light focus:outline-none focus:ring-2 focus:ring-energy"
                    >
                      {(packList.length
                        ? packList
                        : [
                          { id: 'essentiel', name: 'Pack Essentiel', annual: 520 },
                          { id: 'pro', name: 'Pack Pro', annual: 850 },
                          { id: 'intense', name: 'Pack Intense', annual: 1280 },
                          { id: 'dimacare', name: 'DimaCare', annual: 165 },
                        ]
                      ).map((p) => (
                        <option key={p.id} value={p.id} className="bg-navy text-light">
                          {p.name} ({p.annual} DT/mo)
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block text-xs">
                    <span className="mb-1 block font-medium text-light">
                      {copy.signupFields.password} *
                    </span>
                    <input
                      type="password"
                      required
                      minLength={4}
                      value={suPass}
                      onChange={(e) => setSuPass(e.target.value)}
                      className="w-full rounded-xl border border-light/15 bg-navy px-3 py-2 text-sm text-light focus:outline-none focus:ring-2 focus:ring-energy"
                    />
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-energy px-5 py-3 text-sm font-bold text-navy transition-colors hover:bg-mint disabled:opacity-60 cursor-pointer"
                >
                  <span>{copy.signupFields.submitBtn}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </ElectricBorder>
      </div>

      {/* Right: Admin Operations Card */}
      <div className="lg:col-span-5">
        <ElectricBorder
          color="#B6F36B"
          speed={0.9}
          chaos={0.14}
          borderRadius={22}
          displacement={26}
          glowOpacity={0.24}
        >
          <div className="flex h-full flex-col justify-between rounded-[21px] border border-energy/30 bg-navy p-6 sm:p-8">
            <div>
              <div className="flex items-center gap-2 font-display text-xl font-bold text-energy">
                <Shield className="h-5 w-5" aria-hidden="true" />
                <span>{copy.adminTitle}</span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted">{copy.adminNote}</p>

              {adminErr && (
                <div className="mt-4 rounded-xl border border-red-400/40 bg-red-500/15 px-4 py-2.5 text-xs text-red-200">
                  {adminErr}
                </div>
              )}

              <form onSubmit={handleAdminLogin} className="mt-6 space-y-4">
                <label className="block text-xs">
                  <span className="mb-1.5 block font-medium text-light">{copy.emailLabel}</span>
                  <input
                    type="email"
                    required
                    value={adEmail}
                    onChange={(e) => setAdEmail(e.target.value)}
                    placeholder="admin@dimaenergy.tn…"
                    className="w-full rounded-xl border border-light/15 bg-charcoal px-3.5 py-2.5 text-sm text-light focus:outline-none focus:ring-2 focus:ring-energy"
                  />
                </label>

                <label className="block text-xs">
                  <span className="mb-1.5 block font-medium text-light">{copy.passwordLabel}</span>
                  <input
                    type="password"
                    required
                    value={adPass}
                    onChange={(e) => setAdPass(e.target.value)}
                    placeholder="admin123…"
                    className="w-full rounded-xl border border-light/15 bg-charcoal px-3.5 py-2.5 text-sm text-light focus:outline-none focus:ring-2 focus:ring-energy"
                  />
                </label>

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-energy/50 bg-[#091423] px-5 py-3 text-xs font-bold uppercase tracking-wider text-energy transition-colors hover:bg-energy hover:text-navy cursor-pointer"
                >
                  <span>{copy.loginAdminBtn}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            </div>

            <div className="mt-6 border-t border-light/10 pt-5">
              <button
                type="button"
                disabled={loading}
                onClick={handleQuickAdmin}
                className="w-full rounded-xl border border-energy/35 bg-energy/10 px-4 py-2.5 font-mono text-xs font-semibold text-energy transition-colors hover:bg-energy hover:text-navy cursor-pointer"
              >
                {copy.quickAdminBtn}
              </button>
            </div>
          </div>
        </ElectricBorder>
      </div>
    </div>
  );
}

