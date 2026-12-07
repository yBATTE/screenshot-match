import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Building2,
  Car,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleDollarSign,
  Cloud,
  Database,
  FileCheck2,
  FileText,
  Globe2,
  Headphones,
  LayoutDashboard,
  Link2,
  MessageCircle,
  MonitorSmartphone,
  MousePointer2,
  Package,
  Plus,
  RefreshCw,
  Server,
  ShieldCheck,
  Sparkles,
  Upload,
  Users,
  Wrench,
  X,
  Zap,
} from "lucide-react";

import { DemoForm } from "./demo-form";
import { DashboardMockup, IndustryMockup, ProductTourMockup, WebsiteMockup, type IndustryKey, type ProductView } from "./product-mockups";
import { Reveal } from "./reveal";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { siteConfig, whatsappUrl } from "@/config/site";
import { cn } from "@/lib/utils";

const problems = [
  "Información dispersa en planillas",
  "Inventario desactualizado",
  "Clientes sin seguimiento",
  "Documentación desorganizada",
  "Una web difícil de actualizar",
  "Poca visibilidad del negocio",
];

const industries: Record<IndustryKey, { label: string; title: string; description: string; icon: typeof Car; features: string[] }> = {
  concesionaria: {
    label: "Concesionarias",
    title: "Del vehículo ingresado a la consulta recibida.",
    description: "Gestioná tu stock, publicá cada unidad en tu catálogo online y registrá los interesados sin duplicar tareas.",
    icon: Car,
    features: ["Gestión de vehículos y disponibilidad", "Catálogo online sincronizado", "Fichas individuales de vehículos", "Registro de clientes interesados", "Control de ventas y documentación", "Consultas por WhatsApp desde cada vehículo"],
  },
  inmobiliaria: {
    label: "Inmobiliarias",
    title: "Propiedades ordenadas. Publicaciones siempre al día.",
    description: "Centralizá propiedades, fotografías y documentación mientras tu web inmobiliaria se mantiene conectada con tu gestión.",
    icon: Building2,
    features: ["Gestión de propiedades", "Publicaciones inmobiliarias", "Galería de fotografías", "Fichas individuales de propiedades", "Documentación centralizada", "Página web inmobiliaria integrada"],
  },
  comercio: {
    label: "Comercios y empresas",
    title: "Una plataforma que se adapta a tu operación.",
    description: "Organizá tu inventario, tus clientes y tu información comercial en un sistema preparado para acompañar tu forma de trabajar.",
    icon: Package,
    features: ["Inventario con fotografías y precios", "Disponibilidad actualizada", "Registro de clientes e interesados", "Seguimiento de operaciones", "Documentación en un único lugar", "Página web conectada con tu gestión"],
  },
};

const syncSteps = [
  { title: "Cargás una publicación", text: "Un vehículo, una propiedad o un producto.", icon: Upload },
  { title: "LB Business la guarda", text: "La información queda centralizada.", icon: Database },
  { title: "Tu web se actualiza", text: "La publicación aparece automáticamente.", icon: Globe2 },
  { title: "Recibís una consulta", text: "El interesado te contacta desde la web.", icon: MessageCircle },
  { title: "Gestionás la operación", text: "Registrás al cliente y hacés seguimiento.", icon: Users },
];

const tourViews: { id: ProductView; label: string }[] = [
  { id: "dashboard", label: "Dashboard" },
  { id: "inventario", label: "Inventario" },
  { id: "ficha", label: "Ficha de vehículo" },
  { id: "clientes", label: "Clientes" },
  { id: "documentos", label: "Documentación" },
  { id: "web", label: "Página web" },
];

const included = [
  { label: "Sistema de gestión LB Business", icon: LayoutDashboard },
  { label: "Página web personalizada", icon: Globe2 },
  { label: "Dominio propio", icon: Link2 },
  { label: "Hosting", icon: Server },
  { label: "Base de datos", icon: Database },
  { label: "Copias de seguridad", icon: ShieldCheck },
  { label: "Soporte técnico", icon: Headphones },
  { label: "Mantenimiento", icon: Wrench },
  { label: "Actualizaciones del sistema", icon: RefreshCw },
];

const faqs = [
  { question: "¿Qué es LB Business?", answer: "Es una plataforma de gestión empresarial que centraliza inventario, clientes, ventas y documentación. Además, conecta esa información con la página web de tu empresa para que puedas administrar todo desde un mismo lugar." },
  { question: "¿Necesito conocimientos técnicos para utilizarlo?", answer: "No. LB Business está pensado para que puedas trabajar con una interfaz clara y sencilla. La configuración técnica, el hosting, la base de datos y las actualizaciones pueden formar parte del servicio." },
  { question: "¿Incluye una página web personalizada?", answer: "Sí, el servicio puede incluir una página web con la identidad de tu empresa y conectada con tu inventario. El alcance exacto se define en una propuesta personalizada según las necesidades de tu negocio." },
  { question: "¿Cómo se actualiza mi catálogo online?", answer: "Cuando cargás o modificás una publicación en LB Business, esa información se refleja automáticamente en tu página web. No necesitás cargar los datos dos veces ni pedir una modificación cada vez que cambia tu inventario." },
  { question: "¿Puedo utilizarlo desde mi celular?", answer: "Sí. Al ser una plataforma web, podés acceder desde computadoras, tablets y celulares con conexión a internet, usando el acceso de tu empresa." },
  { question: "¿Qué incluye la suscripción mensual?", answer: "Puede incluir el sistema de gestión, la página web personalizada, dominio, hosting, base de datos, copias de seguridad, soporte técnico, mantenimiento y actualizaciones. Preparamos una propuesta según lo que tu empresa necesita, sin planes rígidos ni precios genéricos." },
  { question: "¿Cómo puedo solicitar una demostración?", answer: "Completá el formulario de esta página o escribinos por WhatsApp. Vamos a conocer tu negocio y mostrarte cómo LB Business puede adaptarse a tu operación." },
];

function SectionHeading({ eyebrow, title, description, align = "left", dark = false }: { eyebrow: string; title: string; description?: string; align?: "left" | "center"; dark?: boolean }) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
      <span className={cn("eyebrow", dark && "text-brand-blue")}><span className="h-1.5 w-1.5 rounded-full bg-current" />{eyebrow}</span>
      <h2 className={cn("mt-4 font-display text-3xl font-extrabold leading-[1.12] tracking-[-0.04em] text-foreground sm:text-4xl md:text-[2.75rem]", dark && "text-surface-dark-foreground")}>{title}</h2>
      {description && <p className={cn("mt-5 text-base leading-7 text-muted-foreground md:text-lg", dark && "text-surface-dark-muted")}>{description}</p>}
    </div>
  );
}

function FeatureCard({ icon: Icon, title, description, children, className }: { icon: typeof Car; title: string; description: string; children?: ReactNode; className?: string }) {
  return (
    <article className={cn("group relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-soft transition-transform duration-300 hover:-translate-y-1", className)}>
      <div className="relative z-10">
        <div className="grid h-11 w-11 place-items-center rounded-xl bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground"><Icon className="h-5 w-5" /></div>
        <h3 className="mt-5 text-lg font-extrabold tracking-tight">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
        {children}
      </div>
    </article>
  );
}

export function LandingPage() {
  const [industry, setIndustry] = useState<IndustryKey>("concesionaria");
  const [activeStep, setActiveStep] = useState(0);
  const [tourView, setTourView] = useState<ProductView>("dashboard");
  const selectedIndustry = industries[industry];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActiveStep((current) => (current + 1) % syncSteps.length), 3200);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="overflow-x-clip">
      <SiteHeader />
      <main>
        <section id="inicio" className="relative bg-hero-gradient pt-28 md:pt-32">
          <div className="pointer-events-none absolute inset-0 grid-fade opacity-35" />
          <div className="section-shell relative grid items-center gap-12 pb-20 pt-8 md:pb-24 lg:grid-cols-[0.88fr_1.12fr] lg:gap-10 lg:pt-12">
            <div className="relative z-10 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-card/80 px-3 py-1.5 text-[0.68rem] font-extrabold uppercase tracking-[0.12em] text-primary shadow-soft backdrop-blur">
                <Sparkles className="h-3.5 w-3.5" /> Gestión + web en un mismo sistema
              </div>
              <h1 className="mt-6 font-display text-[2.8rem] font-extrabold leading-[1.02] tracking-[-0.055em] text-foreground sm:text-6xl lg:text-[4.15rem]">
                Todo tu negocio.<br /><span className="text-brand-gradient">Una sola plataforma.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
                Administrá tu inventario, gestioná tus clientes, organizá tu documentación y conectá tu negocio con una página web profesional. Todo desde LB Business.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#demo" className="inline-flex h-13 items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 text-sm font-extrabold text-primary-foreground shadow-button transition-all hover:-translate-y-0.5 hover:bg-primary-dark">Solicitar una demo <ArrowRight className="h-4 w-4" /></a>
                <a href="#funcionalidades" className="inline-flex h-13 items-center justify-center gap-2 rounded-xl border border-border bg-card/80 px-6 py-4 text-sm font-extrabold text-foreground shadow-soft backdrop-blur transition-all hover:-translate-y-0.5 hover:border-primary/30">Conocer la plataforma <ArrowDown className="h-4 w-4" /></a>
              </div>
              <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-muted-foreground">
                {["Todo centralizado", "Web siempre actualizada", "Soporte incluido"].map((item) => <span key={item} className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-success-foreground" />{item}</span>)}
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-2xl lg:max-w-none">
              <div className="absolute -inset-8 rounded-full bg-primary/10 blur-3xl" />
              <DashboardMockup className="relative rotate-[0.6deg]" />
              <WebsiteMockup className="relative z-10 -mt-20 ml-auto w-[65%] rotate-[-2deg] sm:-mt-24 sm:w-[55%]" />
              <div className="float-slow absolute -left-2 top-1/2 z-20 hidden items-center gap-2 rounded-xl border border-border bg-card px-3 py-2.5 shadow-panel sm:flex lg:-left-5">
                <div className="grid h-8 w-8 place-items-center rounded-full bg-success/15"><RefreshCw className="h-4 w-4 text-success-foreground" /></div>
                <div><p className="text-[10px] font-extrabold">Web sincronizada</p><p className="mt-0.5 text-[8px] text-muted-foreground">Automáticamente</p></div>
              </div>
            </div>
          </div>
          <div className="relative border-y border-border/70 bg-card/70 backdrop-blur">
            <div className="section-shell grid grid-cols-2 divide-x divide-border/70 py-5 sm:grid-cols-5">
              {[
                { icon: Package, label: "Inventario" },
                { icon: Users, label: "Clientes" },
                { icon: CircleDollarSign, label: "Ventas" },
                { icon: FileText, label: "Documentos" },
                { icon: Globe2, label: "Página web" },
              ].map((item, index) => (
                <div key={item.label} className={cn("flex items-center justify-center gap-2 px-2 text-[0.68rem] font-extrabold uppercase tracking-[0.09em] text-muted-foreground", index === 4 && "col-span-2 mt-5 border-t border-border/70 pt-5 sm:col-span-1 sm:mt-0 sm:border-t-0 sm:pt-0")}><item.icon className="h-4 w-4 text-primary" />{item.label}</div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28">
          <div className="section-shell grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <Reveal>
              <SectionHeading eyebrow="Menos tareas repetitivas" title="Dejá atrás los procesos manuales." description="Tu negocio no debería funcionar a base de parches. LB Business reúne la información que hoy está repartida y la convierte en una forma de trabajo más simple." />
              <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {problems.map((problem) => <div key={problem} className="flex items-center gap-3 rounded-xl border border-border bg-muted/50 p-3 text-sm font-semibold text-muted-foreground"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-destructive/10"><X className="h-3.5 w-3.5 text-destructive" /></span>{problem}</div>)}
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="relative overflow-hidden rounded-3xl bg-dark-gradient p-6 text-surface-dark-foreground shadow-panel sm:p-9">
                <div className="absolute inset-0 grid-fade opacity-10" />
                <div className="relative text-center"><div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand-gradient shadow-button"><LayoutDashboard className="h-7 w-7 text-primary-foreground" /></div><h3 className="mt-5 text-2xl font-extrabold tracking-tight">Una única fuente de verdad</h3><p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-surface-dark-muted">Cada dato vive en un mismo sistema y llega a donde lo necesitás.</p></div>
                <div className="relative mt-8 grid grid-cols-2 gap-3">
                  {[
                    { icon: Package, title: "Inventario", text: "Estados y publicaciones" },
                    { icon: Users, title: "Clientes", text: "Contactos e interesados" },
                    { icon: FileCheck2, title: "Documentos", text: "Archivos organizados" },
                    { icon: Globe2, title: "Página web", text: "Catálogo sincronizado" },
                  ].map((item) => (
                    <div key={item.title} className="rounded-xl border border-sidebar-border bg-sidebar-accent/60 p-4"><item.icon className="h-5 w-5 text-brand-blue" /><p className="mt-3 text-sm font-extrabold">{item.title}</p><p className="mt-1 text-[11px] text-surface-dark-muted">{item.text}</p></div>
                  ))}
                </div>
                <div className="relative mt-5 flex items-center justify-center gap-2 rounded-xl bg-success/10 px-4 py-3 text-xs font-bold text-success"><Zap className="h-4 w-4" /> Menos duplicación. Más control.</div>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="funcionalidades" className="bg-muted/45 py-20 md:py-28">
          <div className="section-shell">
            <Reveal><SectionHeading align="center" eyebrow="Funcionalidades" title="Todo lo que necesitás para gestionar tu negocio." description="Herramientas concretas para ordenar tu día a día, conectar a tu equipo y hacer que la información trabaje para vos." /></Reveal>
            <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Reveal className="md:col-span-2" delay={50}><FeatureCard icon={Package} title="Gestión de inventario" description="Administrá vehículos, propiedades o productos con fotografías, precios, características y estados de disponibilidad." className="h-full pb-44 sm:pb-36">
                <div className="absolute inset-x-6 bottom-6 space-y-2">
                  {["Ford Focus Titanium", "Volkswagen Taos"].map((item, index) => <div key={item} className="flex items-center gap-3 rounded-xl border border-border bg-muted/60 p-2.5"><div className="grid h-10 w-12 place-items-center rounded-lg bg-secondary"><Car className="h-5 w-5 text-primary/60" /></div><div className="min-w-0 flex-1"><p className="truncate text-[11px] font-extrabold">{item}</p><p className="mt-0.5 text-[9px] text-muted-foreground">{index === 0 ? "2021 · Automático" : "2023 · 18.500 km"}</p></div><span className="rounded-full bg-success/10 px-2 py-1 text-[8px] font-bold text-success-foreground">Publicado</span></div>)}
                </div>
              </FeatureCard></Reveal>
              <Reveal delay={100}><FeatureCard icon={Users} title="Gestión de clientes" description="Centralizá datos, registrá interesados y hacé seguimiento de cada oportunidad comercial." className="h-full" /></Reveal>
              <Reveal delay={150}><FeatureCard icon={CircleDollarSign} title="Gestión de ventas" description="Organizá tus operaciones y mantené un registro claro de los movimientos comerciales." className="h-full" /></Reveal>
              <Reveal delay={100}><FeatureCard icon={FileText} title="Gestión documental" description="Guardá y organizá la documentación de tu negocio en un único lugar." className="h-full pb-28">
                <div className="absolute inset-x-6 bottom-6 flex items-center gap-3 rounded-xl border border-border bg-muted/60 p-3"><FileCheck2 className="h-6 w-6 text-primary" /><div><p className="text-[10px] font-extrabold">Documentación</p><p className="text-[8px] text-muted-foreground">Asociada a cada ficha</p></div><Check className="ml-auto h-4 w-4 text-success-foreground" /></div>
              </FeatureCard></Reveal>
              <Reveal className="md:col-span-2 lg:row-span-2" delay={150}><FeatureCard icon={Globe2} title="Página web integrada" description="Cada modificación en tu inventario se refleja automáticamente en tu página web, sin cargar la información dos veces." className="h-full pb-[20rem] sm:pb-[21rem]">
                <WebsiteMockup className="absolute inset-x-6 bottom-6 shadow-soft" />
              </FeatureCard></Reveal>
              <Reveal delay={200}><FeatureCard icon={LayoutDashboard} title="Panel administrativo" description="Accedé a la información de tu empresa desde una interfaz moderna, centralizada y fácil de utilizar." className="h-full" /></Reveal>
              <Reveal delay={250}><FeatureCard icon={Building2} title="Gestión multiempresa" description="Cada negocio cuenta con su propio espacio, información y configuración." className="h-full" /></Reveal>
            </div>
          </div>
        </section>

        <section id="soluciones" className="py-20 md:py-28">
          <div className="section-shell">
            <Reveal><SectionHeading align="center" eyebrow="Soluciones por industria" title="Una plataforma para cada tipo de negocio." description="Elegí una industria y descubrí cómo LB Business se adapta a su operación diaria." /></Reveal>
            <Reveal delay={80}>
              <div className="mx-auto mt-8 grid max-w-2xl grid-cols-3 rounded-2xl border border-border bg-muted p-1.5" role="tablist" aria-label="Elegir industria">
                {(Object.keys(industries) as IndustryKey[]).map((key) => {
                  const item = industries[key];
                  return <button key={key} type="button" role="tab" aria-selected={industry === key} aria-controls="industry-panel" onClick={() => setIndustry(key)} className={cn("flex min-h-11 items-center justify-center gap-2 rounded-xl px-2 text-xs font-extrabold transition-all sm:px-4 sm:text-sm", industry === key ? "bg-card text-primary shadow-soft" : "text-muted-foreground hover:text-foreground")}><item.icon className="hidden h-4 w-4 sm:block" />{item.label === "Comercios y empresas" ? <><span className="sm:hidden">Comercios</span><span className="hidden sm:inline">{item.label}</span></> : item.label}</button>;
                })}
              </div>
            </Reveal>
            <div id="industry-panel" role="tabpanel" className="mt-10 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div key={`${industry}-copy`}>
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-secondary text-primary"><selectedIndustry.icon className="h-6 w-6" /></div>
                <h3 className="mt-5 text-3xl font-extrabold leading-tight tracking-[-0.035em]">{selectedIndustry.title}</h3>
                <p className="mt-4 text-base leading-7 text-muted-foreground">{selectedIndustry.description}</p>
                <ul className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  {selectedIndustry.features.map((feature) => <li key={feature} className="flex items-start gap-2.5 text-sm font-semibold leading-5"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{feature}</li>)}
                </ul>
                <a href="#demo" className="mt-8 inline-flex items-center gap-2 text-sm font-extrabold text-primary hover:gap-3">Quiero una demo para mi negocio <ArrowRight className="h-4 w-4" /></a>
              </div>
              <div key={industry} className="animate-enter"><IndustryMockup industry={industry} /><p className="mt-3 text-center text-[11px] text-muted-foreground">Vista ilustrativa de funciones disponibles en LB Business.</p></div>
            </div>
          </div>
        </section>

        <section id="como-funciona" className="bg-dark-gradient py-20 text-surface-dark-foreground md:py-28">
          <div className="section-shell">
            <Reveal><SectionHeading align="center" dark eyebrow="Sistema + página web" title="Actualizá una vez. Publicá automáticamente." description="Tu sistema de gestión y tu página web trabajan juntos. Cargás la información una sola vez y LB Business se ocupa de mantenerla conectada." /></Reveal>
            <div className="mt-12 grid gap-2 md:grid-cols-5">
              {syncSteps.map((step, index) => (
                <button key={step.title} type="button" onClick={() => setActiveStep(index)} className={cn("relative flex items-center gap-3 rounded-xl border p-4 text-left transition-all md:block", activeStep === index ? "border-brand-blue/50 bg-sidebar-accent text-surface-dark-foreground" : "border-sidebar-border bg-sidebar-accent/30 text-surface-dark-muted hover:bg-sidebar-accent/60")} aria-pressed={activeStep === index}>
                  <div className={cn("grid h-9 w-9 shrink-0 place-items-center rounded-lg", activeStep === index ? "bg-brand-gradient text-primary-foreground" : "bg-sidebar-accent")}><step.icon className="h-4 w-4" /></div>
                  <div className="min-w-0 md:mt-4"><p className="text-xs font-extrabold">{step.title}</p><p className="mt-1 text-[10px] leading-4 opacity-75">{step.text}</p></div>
                  <span className="absolute right-3 top-3 text-[9px] font-black opacity-40">0{index + 1}</span>
                </button>
              ))}
            </div>
            <div className="relative mt-12 grid items-center gap-10 lg:grid-cols-[1fr_auto_0.78fr] lg:gap-8">
              <DashboardMockup className="dark-panel-border shadow-none" />
              <div className="relative mx-auto flex flex-col items-center gap-3 lg:px-2">
                <div className="h-10 w-px bg-brand-blue/50 lg:h-24" />
                <div className="sync-pulse grid h-12 w-12 place-items-center rounded-full bg-brand-gradient shadow-button"><Zap className="h-5 w-5 text-primary-foreground" /></div>
                <p className="whitespace-nowrap text-[10px] font-extrabold uppercase tracking-[0.16em] text-brand-blue">Sincronización</p>
                <div className="h-10 w-px bg-brand-blue/50 lg:h-24" />
              </div>
              <WebsiteMockup className="dark-panel-border shadow-none" />
            </div>
            <div className="mt-8 flex items-center justify-center gap-2 text-center text-xs text-surface-dark-muted"><MousePointer2 className="h-4 w-4 text-brand-blue" /> Seleccioná cada paso para recorrer el proceso</div>
          </div>
        </section>

        <section className="py-20 md:py-28">
          <div className="section-shell">
            <Reveal><SectionHeading align="center" eyebrow="Conocé LB Business por dentro" title="Una experiencia clara, de principio a fin." description="Navegá por las distintas vistas y descubrí cómo se organiza la información de tu empresa." /></Reveal>
            <Reveal delay={80}>
              <div className="mt-8 flex gap-2 overflow-x-auto pb-3 md:justify-center" role="tablist" aria-label="Recorrer vistas de LB Business">
                {tourViews.map((view) => <button key={view.id} type="button" role="tab" aria-selected={tourView === view.id} onClick={() => setTourView(view.id)} className={cn("min-h-11 shrink-0 rounded-xl border px-4 text-xs font-extrabold transition-all", tourView === view.id ? "border-primary bg-primary text-primary-foreground shadow-button" : "border-border bg-card text-muted-foreground hover:border-primary/30 hover:text-foreground")}>{view.label}</button>)}
              </div>
            </Reveal>
            <div className="relative mx-auto mt-6 max-w-5xl">
              <div className="absolute -inset-10 rounded-full bg-primary/8 blur-3xl" />
              <div key={tourView} className="animate-enter relative rounded-3xl border border-border bg-card p-3 shadow-panel sm:p-5"><ProductTourMockup view={tourView} /></div>
              <p className="mt-4 text-center text-[11px] text-muted-foreground">Recorrido visual con pantallas ilustrativas de las funciones disponibles.</p>
            </div>
          </div>
        </section>

        <section className="bg-muted/45 py-20 md:py-28">
          <div className="section-shell grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <Reveal>
              <SectionHeading eyebrow="Suscripción mensual" title="Todo incluido. Todo conectado." description="Un servicio pensado para que te ocupes de tu negocio, no de la infraestructura. El alcance se adapta a lo que tu empresa necesita." />
              <div className="mt-8 rounded-2xl border border-primary/15 bg-card p-5 shadow-soft">
                <div className="flex items-start gap-3"><div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-secondary"><Cloud className="h-5 w-5 text-primary" /></div><div><h3 className="font-extrabold">Una propuesta a tu medida</h3><p className="mt-1 text-sm leading-6 text-muted-foreground">Sin planes genéricos ni precios inventados. Conversemos sobre tu operación y armamos el servicio que necesitás.</p></div></div>
                <a href="#demo" className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-extrabold text-primary-foreground shadow-button hover:bg-primary-dark">Solicitar una propuesta <ArrowRight className="h-4 w-4" /></a>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="grid gap-3 sm:grid-cols-2">
                {included.map((item) => <div key={item.label} className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-soft"><div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-secondary text-primary"><item.icon className="h-4 w-4" /></div><p className="text-sm font-bold leading-5">{item.label}</p></div>)}
              </div>
            </Reveal>
          </div>
        </section>

        <section id="preguntas" className="py-20 md:py-28">
          <div className="section-shell grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
            <Reveal><SectionHeading eyebrow="Preguntas frecuentes" title="Todo lo que querés saber antes de empezar." description="Y si tu pregunta no está acá, estamos a un mensaje de distancia." /><a href={whatsappUrl} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 text-sm font-extrabold text-primary hover:underline">Hacer otra pregunta <MessageCircle className="h-4 w-4" /></a></Reveal>
            <Reveal delay={100}>
              <div className="divide-y divide-border border-y border-border">
                {faqs.map((faq, index) => <details key={faq.question} className="group py-1" open={index === 0}><summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-left text-sm font-extrabold marker:content-none sm:text-base">{faq.question}<span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-secondary text-primary transition-transform group-open:rotate-45"><Plus className="h-4 w-4" /></span></summary><p className="max-w-2xl pb-6 pr-10 text-sm leading-7 text-muted-foreground">{faq.answer}</p></details>)}
              </div>
            </Reveal>
          </div>
        </section>

        <section id="demo" className="relative bg-dark-gradient py-20 text-surface-dark-foreground md:py-28">
          <div className="pointer-events-none absolute inset-0 grid-fade opacity-10" />
          <div className="section-shell relative grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <Reveal>
              <span className="eyebrow text-brand-blue"><span className="h-1.5 w-1.5 rounded-full bg-current" />Conozcámonos</span>
              <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1.08] tracking-[-0.045em] sm:text-5xl">Es momento de llevar tu negocio al siguiente nivel.</h2>
              <p className="mt-5 text-base leading-7 text-surface-dark-muted md:text-lg">Centralizá tu operación, simplificá tus procesos y dedicá más tiempo a hacer crecer tu empresa.</p>
              <div className="mt-8 space-y-4">
                {["Una demostración pensada para tu negocio", "Respuestas concretas sobre tu operación", "Una propuesta sin compromiso"].map((item) => <div key={item} className="flex items-center gap-3 text-sm font-semibold"><CheckCircle2 className="h-5 w-5 text-brand-blue" />{item}</div>)}
              </div>
              <div className="mt-8 border-t border-sidebar-border pt-6"><p className="text-xs text-surface-dark-muted">¿Preferís hablar directamente?</p><a href={whatsappUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-sidebar-border bg-sidebar-accent px-5 text-sm font-extrabold text-surface-dark-foreground transition-colors hover:bg-sidebar-accent/70"><MessageCircle className="h-5 w-5 text-brand-blue" />Contactar por WhatsApp <ArrowUpRight className="h-4 w-4" /></a></div>
            </Reveal>
            <Reveal delay={120}><div className="text-foreground"><DemoForm /></div></Reveal>
          </div>
        </section>
      </main>
      <SiteFooter />
      <a href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Contactar a LB Business por WhatsApp" className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-success text-success-foreground shadow-panel transition-transform hover:-translate-y-1 hover:scale-105"><MessageCircle className="h-6 w-6" /></a>
    </div>
  );
}
