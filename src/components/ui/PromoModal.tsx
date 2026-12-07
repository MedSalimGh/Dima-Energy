'use client';

import React, { useEffect } from 'react';
import { X, Sparkles, Check, ArrowRight } from 'lucide-react';
import { useLocale } from '@/i18n/LocaleContext';
import ElectricBorder from '@/components/ui/ElectricBorder';

interface PromoModalProps {
  open: boolean;
  fromSignup: boolean;
  onClose: () => void;
  onClaimAndScroll: () => void;
}

export default function PromoModal({
  open,
  fromSignup,
  onClose,
  onClaimAndScroll,
}: PromoModalProps) {
  const { t } = useLocale();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) {
    return (
      <div className="fixed bottom-5 left-5 z-40">
        <ElectricBorder
          color="#78F0B0"
          speed={1.0}
          chaos={0.14}
          borderRadius={9999}
          displacement={20}
          glowOpacity={0.24}
        >
          <button
            type="button"
            onClick={onClaimAndScroll}
            className="inline-flex items-center gap-2 rounded-full bg-[#091423] px-3.5 py-2 font-mono text-[11px] font-bold text-mint shadow-lg backdrop-blur-md transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.promoModal.floatingTrigger}</span>
          </button>
        </ElectricBorder>
      </div>
    );
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="promo-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm overscroll-contain"
    >
      <div className="w-full max-w-lg">
        <ElectricBorder
          color="#B6F36B"
          speed={1.1}
          chaos={0.18}
          borderRadius={24}
          displacement={40}
          glowOpacity={0.32}
        >
          <div className="relative rounded-[21px] border border-light/20 bg-navy p-6 text-light sm:p-8">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close promotion popup"
              className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-light/15 bg-charcoal text-muted hover:text-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-energy cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="inline-flex items-center gap-2 rounded-full border border-mint/30 bg-slate px-3 py-1 font-mono text-[10px] font-semibold text-mint">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              <span>{t.promoModal.badge}</span>
            </div>

            {fromSignup ? (
              <div className="mt-4">
                <h3
                  id="promo-modal-title"
                  className="font-display text-2xl font-bold text-energy sm:text-3xl"
                >
                  {t.promoModal.submittedTitle}
                </h3>
                <div className="mt-3 inline-block rounded-lg border border-energy/40 bg-energy/10 px-3 py-1.5 font-mono text-sm font-bold text-energy">
                  {t.promoModal.submittedPassCode}
                </div>
              </div>
            ) : (
              <h3
                id="promo-modal-title"
                className="mt-4 font-display text-2xl font-bold text-light sm:text-3xl"
              >
                {t.promoModal.title}
              </h3>
            )}

            <p className="mt-3 text-sm leading-relaxed text-light/80">{t.promoModal.subtitle}</p>

            <ul className="mt-5 space-y-2.5 rounded-xl border border-light/10 bg-charcoal p-4">
              {t.promoModal.perks.map((perk) => (
                <li key={perk} className="flex items-start gap-2.5 text-xs text-light/90">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-energy" aria-hidden="true" />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>

            <p className="mt-3 text-[11px] leading-relaxed text-muted">
              {t.promoModal.disclaimer}
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              {!fromSignup && (
                <button
                  type="button"
                  onClick={onClaimAndScroll}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-energy/50 bg-[#091423] px-5 py-3 text-xs font-bold tracking-wider text-energy uppercase transition-colors hover:bg-energy hover:text-navy cursor-pointer"
                >
                  <span>{t.promoModal.claimBtn}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center rounded-xl border border-light/20 bg-charcoal px-5 py-3 text-sm font-medium text-light hover:border-light/40 cursor-pointer"
              >
                {t.promoModal.dismissBtn}
              </button>
            </div>
          </div>
        </ElectricBorder>
      </div>
    </div>
  );
}
