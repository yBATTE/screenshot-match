import type { ReactNode } from "react";
import { ArrowLeft, Mail, MessageCircle } from "lucide-react";

import { BrandLogo } from "./brand-logo";
import { siteConfig, whatsappUrl } from "@/config/site";

export function LegalPage({ eyebrow, title, introduction, children }: { eyebrow: string; title: string; introduction: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-muted/35">
      <header className="border-b border-border bg-card">
        <div className="section-shell flex h-20 items-center justify-between"><a href="/" aria-label="Volver al inicio de LB Business"><BrandLogo /></a><a href="/" className="inline-flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-primary"><ArrowLeft className="h-4 w-4" />Volver al inicio</a></div>
      </header>
      <main className="section-shell py-16 md:py-24">
        <div className="mx-auto max-w-3xl">
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-[-0.045em] sm:text-5xl">{title}</h1>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">{introduction}</p>
          <article className="mt-10 rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-10">
            {children}
            <div className="mt-10 border-t border-border pt-8">
              <h2 className="text-xl font-extrabold">Contacto</h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">Para consultas sobre esta información, podés comunicarte con LB CodeWorks por cualquiera de estos medios:</p>
              <div className="mt-4 flex flex-col gap-3 text-sm font-semibold"><a className="flex items-center gap-2 text-primary hover:underline" href={`mailto:${siteConfig.email}`}><Mail className="h-4 w-4" />{siteConfig.email}</a><a className="flex items-center gap-2 text-primary hover:underline" href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle className="h-4 w-4" />{siteConfig.whatsappDisplay}</a></div>
            </div>
          </article>
        </div>
      </main>
    </div>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return <section className="mb-8"><h2 className="text-xl font-extrabold tracking-tight">{title}</h2><div className="mt-3 space-y-3 text-sm leading-7 text-muted-foreground">{children}</div></section>;
}
