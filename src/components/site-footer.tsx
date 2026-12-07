import { ArrowUpRight, Instagram, Mail, MessageCircle } from "lucide-react";

import { BrandLogo } from "./brand-logo";
import { navigation, siteConfig, whatsappUrl } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="section-shell py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_0.8fr_1fr]">
          <div>
            <a href="#inicio" aria-label="LB Business, ir al inicio"><BrandLogo /></a>
            <p className="mt-5 max-w-sm text-sm leading-6 text-muted-foreground">
              Todo tu negocio, conectado. Gestión empresarial y página web trabajando juntas en una sola plataforma.
            </p>
            <a href={siteConfig.developerUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-foreground hover:text-primary">
              Desarrollado por LB CodeWorks <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
          <div>
            <h2 className="text-xs font-extrabold uppercase tracking-[0.14em]">Explorá LB Business</h2>
            <nav className="mt-5 flex flex-col items-start gap-3" aria-label="Navegación del pie de página">
              {navigation.slice(1).map((item) => <a key={item.href} href={item.href} className="text-sm text-muted-foreground hover:text-primary">{item.label}</a>)}
              <a href={siteConfig.loginUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm font-semibold text-foreground hover:text-primary">Acceso a clientes <ArrowUpRight className="h-3.5 w-3.5" /></a>
            </nav>
          </div>
          <div>
            <h2 className="text-xs font-extrabold uppercase tracking-[0.14em]">Hablemos de tu negocio</h2>
            <div className="mt-5 space-y-3">
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary"><MessageCircle className="h-4 w-4 shrink-0 text-primary" />{siteConfig.whatsappDisplay}</a>
              <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary"><Mail className="h-4 w-4 shrink-0 text-primary" />{siteConfig.email}</a>
              <a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary"><Instagram className="h-4 w-4 shrink-0 text-primary" />@codeworkslb</a>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} LB Business. Todos los derechos reservados.</p>
          <div className="flex gap-5"><a href="/privacidad" className="hover:text-foreground">Política de privacidad</a><a href="/terminos" className="hover:text-foreground">Términos y condiciones</a></div>
        </div>
      </div>
    </footer>
  );
}
