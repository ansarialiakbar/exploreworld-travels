import { Compass, MessageCircle, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import { buildGeneralQuoteMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

export default function Home() {
  const sampleWhatsAppUrl = buildWhatsAppUrl(buildGeneralQuoteMessage());

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center gap-8 px-6 py-16">
      <div className="rounded-2xl border border-border-subtle bg-surface p-8 shadow-sm">
        <div className="inline-flex items-center gap-2 rounded-full bg-teal-soft px-3 py-1 text-xs font-semibold text-teal-dark">
          <Compass className="h-4 w-4" />
          Phase 1 Complete — Design System &amp; Config Ready
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
          {SITE_CONFIG.agencyName}
        </h1>
        <p className="mt-2 max-w-2xl text-base text-ink-muted">
          {SITE_CONFIG.description}
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-4">
          <div className="rounded-xl border border-border-subtle p-4">
            <div className="h-10 w-full rounded-lg bg-navy" />
            <p className="mt-2 text-xs font-semibold text-navy">Deep Navy (#102A43)</p>
          </div>
          <div className="rounded-xl border border-border-subtle p-4">
            <div className="h-10 w-full rounded-lg bg-teal" />
            <p className="mt-2 text-xs font-semibold text-navy">Teal (#0D9488)</p>
          </div>
          <div className="rounded-xl border border-border-subtle p-4">
            <div className="h-10 w-full rounded-lg border border-border-subtle bg-canvas" />
            <p className="mt-2 text-xs font-semibold text-navy">Background (#F8FAFC)</p>
          </div>
          <div className="rounded-xl border border-border-subtle p-4">
            <div className="h-10 w-full rounded-lg bg-ink" />
            <p className="mt-2 text-xs font-semibold text-navy">Text Ink (#243B53)</p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href={sampleWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-teal px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-dark"
          >
            <MessageCircle className="h-4 w-4" />
            Test WhatsApp Config ({SITE_CONFIG.whatsappNumber})
          </a>
          <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
            <ShieldCheck className="h-4 w-4 text-teal" />
            {SITE_CONFIG.demoNotice}
          </span>
        </div>
      </div>
    </main>
  );
}
