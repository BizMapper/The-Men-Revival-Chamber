"use client";

import React, { useEffect, useRef, useState } from "react";
import { SITE_CONFIG, formatAud } from "@/lib/site-config";
import type { BookingPlanId } from "./BookingContext";
import {
  CheckIcon,
  CloseIcon,
  CreditCardIcon,
  ExternalLinkIcon,
  InstagramIcon,
  ShieldIcon,
} from "./Icons";

declare global {
  interface Window {
    Cal?: {
      (action: string, ...args: unknown[]): void;
      loaded?: boolean;
      ns?: Record<string, ((...args: unknown[]) => void) & { q?: unknown[] }>;
      q?: unknown[];
      config?: { forwardQueryParams?: boolean };
    };
  }
}

interface BookingDrawerProps {
  isOpen: boolean;
  activePlan: BookingPlanId;
  onSelectPlan: (plan: BookingPlanId) => void;
  onClose: () => void;
}

/**
 * Cal.com + Stripe Booking Drawer.
 *
 * Performance note (Lighthouse 100):
 * The Cal.com embed script is ONLY loaded when a visitor opens this drawer AND
 * a live Cal.com slug has been configured in `src/lib/site-config.ts`. Zero
 * third-party scripts touch the initial page load!
 */
export function BookingDrawer({
  isOpen,
  activePlan,
  onSelectPlan,
  onClose,
}: BookingDrawerProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const calMountRef = useRef<HTMLDivElement>(null);
  const [singleMinutes, setSingleMinutes] = useState<number>(60);

  // Resolve the selected plan's pricing, Cal.com link, and Stripe Payment Link.
  const membership = SITE_CONFIG.memberships.find((m) => m.id === activePlan);
  const isSingle = activePlan === "single";
  const selectedDuration =
    SITE_CONFIG.singleSession.durations.find((d) => d.minutes === singleMinutes) ??
    SITE_CONFIG.singleSession.durations[1];

  const planDetails = isSingle
    ? {
        id: `single-${selectedDuration.minutes}`,
        name: `${SITE_CONFIG.singleSession.name} — ${selectedDuration.label}`,
        subtitle: SITE_CONFIG.singleSession.subtitle,
        priceLabel: `${formatAud(selectedDuration.price)} AUD`,
        priceSub: "per session · one-time booking",
        depositNote: "No holding deposit required. Pay in advance to confirm.",
        calLink: (
          selectedDuration.calLink || SITE_CONFIG.booking.singleSessionCalLink
        ).trim(),
        stripeUrl: (
          selectedDuration.stripeUrl || SITE_CONFIG.booking.singleSessionStripeUrl
        ).trim(),
      }
    : {
        id: membership!.id,
        name: membership!.name,
        subtitle: membership!.shortTag,
        priceLabel: `${formatAud(membership!.pricePerSession)} AUD`,
        priceSub: `per session · billed ${membership!.billingCycle}`,
        depositNote: `Initial payment today: ${formatAud(
          membership!.initialPayment
        )} (${formatAud(membership!.deposit)} refundable holding deposit + first session).`,
        calLink: membership!.calLink.trim(),
        stripeUrl: membership!.stripeUrl.trim(),
      };

  // Focus close button & lock body scroll while open; close on Escape.
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  // On-demand Cal.com embed loader (uses Cal's official namespace queue stub).
  useEffect(() => {
    if (!isOpen || !planDetails.calLink || !calMountRef.current) return;

    const mount = calMountRef.current;
    mount.innerHTML = "";
    const namespace = `revival-${planDetails.id}`;
    const origin = SITE_CONFIG.booking.calEmbedOrigin;
    const scriptSrc = `${origin}/embed/embed.js`;

    // Bootstrap official Cal queue stub so calls work before or after embed.js loads.
    if (!window.Cal) {
      const cal = function (...args: unknown[]) {
        if (!cal.loaded) {
          cal.ns = {};
          cal.q = cal.q || [];
          const script = document.createElement("script");
          script.id = "cal-embed-script";
          script.src = scriptSrc;
          script.async = true;
          document.head.appendChild(script);
          cal.loaded = true;
        }
        if (args[0] === "init") {
          const nsName = args[1];
          const api = function (...nsArgs: unknown[]) {
            api.q.push(nsArgs);
          } as ((...nsArgs: unknown[]) => void) & { q: unknown[] };
          api.q = [];
          if (typeof nsName === "string") {
            cal.ns = cal.ns || {};
            cal.ns[nsName] = cal.ns[nsName] || api;
            cal.ns[nsName].q = cal.ns[nsName].q || [];
            cal.ns[nsName].q.push(args);
            cal.q = cal.q || [];
            cal.q.push(["initNamespace", nsName]);
          } else {
            cal.q = cal.q || [];
            cal.q.push(args);
          }
          return;
        }
        cal.q = cal.q || [];
        cal.q.push(args);
      } as NonNullable<Window["Cal"]>;
      window.Cal = cal;
    }

    window.Cal.config = window.Cal.config || {};
    window.Cal.config.forwardQueryParams = true;

    window.Cal("init", namespace, { origin });
    window.Cal.ns?.[namespace]?.("inline", {
      elementOrSelector: mount,
      calLink: planDetails.calLink,
      config: {
        layout: "month_view",
        theme: "dark",
        useSlotsViewOnSmallScreen: "true",
      },
    });
    window.Cal.ns?.[namespace]?.("ui", {
      theme: "dark",
      hideEventTypeDetails: false,
      layout: "month_view",
      cssVarsPerTheme: {
        light: { "cal-brand": "#d19652" },
        dark: { "cal-brand": "#d19652" },
      },
    });
  }, [isOpen, planDetails.calLink, planDetails.id]);

  if (!isOpen) return null;

  const tabs: { id: BookingPlanId; label: string }[] = [
    { id: "single", label: "Single Session" },
    { id: "intensive", label: "Weekly · $135" },
    { id: "balance", label: "Fortnightly · $142.50" },
    { id: "maintenance", label: "Monthly · $150" },
  ];

  const hasCal = Boolean(planDetails.calLink);
  const hasStripe = Boolean(planDetails.stripeUrl);

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="drawer-panel">
        {/* Drawer Header */}
        <div className="drawer-header">
          <div>
            <p
              style={{
                fontSize: "0.72rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "var(--gold-mid)",
                fontWeight: 600,
              }}
            >
              Online Booking · Condell Park
            </p>
            <h2 id="booking-drawer-title" className="drawer-title">
              Reserve Your Session
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="drawer-close"
            onClick={onClose}
            aria-label="Close booking drawer"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="drawer-body">
          {/* Plan Switcher Tabs */}
          <div role="group" aria-label="Select booking option" className="plan-tabs">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className="plan-tab"
                aria-pressed={activePlan === tab.id}
                onClick={() => onSelectPlan(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Single Session Duration Switcher */}
          {isSingle && (
            <div
              role="group"
              aria-label="Select single session duration"
              className="plan-tabs"
              style={{ marginTop: -6 }}
            >
              {SITE_CONFIG.singleSession.durations.map((option) => (
                <button
                  key={option.minutes}
                  type="button"
                  className="plan-tab"
                  aria-pressed={selectedDuration.minutes === option.minutes}
                  onClick={() => setSingleMinutes(option.minutes)}
                >
                  {option.label} · ${option.price}
                </button>
              ))}
            </div>
          )}

          {/* Selected Option Summary */}
          <div className="drawer-summary-card">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                gap: 12,
                flexWrap: "wrap",
              }}
            >
              <div>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.45rem",
                    color: "var(--gold-bright)",
                    lineHeight: 1.15,
                  }}
                >
                  {planDetails.name}
                </h3>
                <p style={{ fontSize: "0.86rem", color: "var(--text-muted)", marginTop: 2 }}>
                  {planDetails.subtitle}
                </p>
              </div>
              <div style={{ textAlign: "right" }}>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.75rem",
                    fontWeight: 700,
                    color: "var(--gold-bright)",
                    lineHeight: 1,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {planDetails.priceLabel}
                </div>
                <span style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
                  {planDetails.priceSub}
                </span>
              </div>
            </div>
            <p
              style={{
                marginTop: 12,
                paddingTop: 12,
                borderTop: "1px solid rgba(217,168,108,0.16)",
                fontSize: "0.86rem",
                color: "var(--text-secondary)",
                lineHeight: 1.5,
              }}
            >
              {planDetails.depositNote}
            </p>
          </div>

          {/* 1. Direct Stripe Payment Link (when configured) */}
          {hasStripe && (
            <a
              href={planDetails.stripeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-full"
            >
              <CreditCardIcon size={18} />
              <span>Pay Securely with Stripe</span>
              <ExternalLinkIcon size={15} />
            </a>
          )}

          {/* 2. Cal.com Inline Scheduler (when configured) */}
          {hasCal ? (
            <div className="drawer-embed-frame">
              <div
                key={planDetails.id}
                ref={calMountRef}
                style={{ width: "100%", minHeight: 360 }}
                aria-label="Cal.com appointment calendar"
              />
            </div>
          ) : (
            /* Graceful live fallback until Cal.com & Stripe links are added in site-config.ts */
            <div className="drawer-fallback">
              <h3>Instant Booking Coming Online</h3>
              <p>
                Our live <strong>Cal.com calendar</strong> and{" "}
                <strong>Stripe checkout</strong> are being connected for{" "}
                {planDetails.name}. To lock in your preferred day and time right
                now, send us a quick DM on Instagram — strictly for men, by
                appointment only.
              </p>
              <ul className="check-list">
                <li>
                  <CheckIcon className="check-icon" />
                  <span>Mention &ldquo;{planDetails.name}&rdquo; &amp; preferred day</span>
                </li>
                <li>
                  <CheckIcon className="check-icon" />
                  <span>{SITE_CONFIG.address.full}</span>
                </li>
              </ul>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-full"
              >
                <InstagramIcon size={18} />
                <span>Book via Instagram DM ({SITE_CONFIG.instagramHandle})</span>
              </a>
              <p style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
                Owner setup: paste your Cal.com slug &amp; Stripe Payment Link inside{" "}
                <code>src/lib/site-config.ts</code> to activate inline scheduling and
                instant online payments automatically.
              </p>
            </div>
          )}

          {/* Cancellation & Trust Footer inside Drawer */}
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 10,
              fontSize: "0.82rem",
              color: "var(--text-muted)",
              lineHeight: 1.5,
            }}
          >
            <ShieldIcon size={16} />
            <p>
              24+ hours&rsquo; notice for free rescheduling or cancellation. Under 24
              hours incurs a 50% fee (up to session price). Encrypted card handling
              via Stripe.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
