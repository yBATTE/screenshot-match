import {
  ArrowUpRight,
  Bell,
  Building2,
  Car,
  Check,
  ChevronDown,
  CircleDollarSign,
  FileText,
  Globe2,
  LayoutDashboard,
  MapPin,
  MessageCircle,
  MoreHorizontal,
  Package,
  Plus,
  Search,
  TrendingUp,
  Users,
} from "lucide-react";

import { cn } from "@/lib/utils";

const inventoryRows = [
  { name: "Ford Focus Titanium", detail: "2021 · Automático", status: "Publicado" },
  { name: "Volkswagen Taos", detail: "2023 · 18.500 km", status: "Publicado" },
  { name: "Toyota Corolla Cross", detail: "2022 · 32.000 km", status: "Reservado" },
];

export function DashboardMockup({ className }: { className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-2xl border border-border bg-card shadow-panel", className)} aria-label="Vista ilustrativa del panel administrativo de LB Business">
      <div className="flex h-9 items-center gap-1.5 border-b border-border bg-muted/70 px-4">
        <span className="h-2 w-2 rounded-full bg-destructive/60" />
        <span className="h-2 w-2 rounded-full bg-warning/70" />
        <span className="h-2 w-2 rounded-full bg-success/70" />
        <div className="mx-auto flex h-5 w-2/5 items-center justify-center rounded-md bg-background text-[7px] font-semibold text-muted-foreground">
          dashboard.lbcodeworks.com.ar
        </div>
      </div>
      <div className="flex h-[24rem] sm:h-[27rem]">
        <div className="hidden w-32 shrink-0 flex-col bg-sidebar p-3 text-sidebar-foreground sm:flex">
          <div className="mb-6 flex items-center gap-2 px-1">
            <div className="grid h-6 w-6 place-items-center rounded-md bg-brand-gradient text-[8px] font-black text-primary-foreground">LB</div>
            <span className="text-[9px] font-extrabold">LB Business</span>
          </div>
          {[
            { icon: LayoutDashboard, label: "Dashboard", active: true },
            { icon: Car, label: "Inventario", active: false },
            { icon: Users, label: "Clientes", active: false },
            { icon: CircleDollarSign, label: "Ventas", active: false },
            { icon: FileText, label: "Documentos", active: false },
            { icon: Globe2, label: "Mi página web", active: false },
          ].map((item) => (
            <div key={item.label} className={cn("mb-1 flex items-center gap-2 rounded-md px-2 py-2 text-[8px] font-semibold", item.active ? "bg-sidebar-accent text-sidebar-accent-foreground" : "text-sidebar-foreground/55")}>
              <item.icon className="h-3 w-3" />
              {item.label}
            </div>
          ))}
          <div className="mt-auto rounded-lg bg-sidebar-accent p-2">
            <p className="text-[7px] font-bold">Norte Automotores</p>
            <p className="mt-1 text-[6px] text-sidebar-foreground/50">Espacio de empresa</p>
          </div>
        </div>
        <div className="min-w-0 flex-1 bg-muted/45 p-3 sm:p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-[8px] font-medium text-muted-foreground">Lunes, 7 de diciembre</p>
              <h3 className="mt-1 text-xs font-extrabold text-foreground sm:text-sm">Buenos días, Lucas</h3>
            </div>
            <div className="flex items-center gap-2">
              <div className="hidden h-7 w-28 items-center gap-1.5 rounded-md border border-border bg-card px-2 text-[7px] text-muted-foreground md:flex">
                <Search className="h-2.5 w-2.5" /> Buscar...
              </div>
              <div className="grid h-7 w-7 place-items-center rounded-md border border-border bg-card"><Bell className="h-3 w-3 text-muted-foreground" /></div>
              <div className="grid h-7 w-7 place-items-center rounded-full bg-primary text-[8px] font-bold text-primary-foreground">LM</div>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {[
              { label: "En inventario", value: "24", icon: Car, trend: "Stock actual" },
              { label: "Interesados", value: "18", icon: Users, trend: "Seguimiento" },
              { label: "Operaciones", value: "7", icon: TrendingUp, trend: "Este mes" },
            ].map((stat) => (
              <div key={stat.label} className="rounded-lg border border-border bg-card p-2.5 sm:p-3">
                <div className="flex items-center justify-between">
                  <stat.icon className="h-3 w-3 text-primary" />
                  <MoreHorizontal className="h-3 w-3 text-muted-foreground/50" />
                </div>
                <p className="mt-2 text-lg font-extrabold tracking-tight sm:text-xl">{stat.value}</p>
                <p className="truncate text-[7px] font-semibold text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
          <div className="mt-2 grid grid-cols-5 gap-2">
            <div className="col-span-3 rounded-lg border border-border bg-card p-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[8px] font-extrabold">Actividad comercial</p>
                  <p className="mt-0.5 text-[6px] text-muted-foreground">Consultas y operaciones</p>
                </div>
                <span className="rounded bg-success/10 px-1.5 py-1 text-[6px] font-bold text-success-foreground">En seguimiento</span>
              </div>
              <div className="mt-4 flex h-16 items-end gap-1.5 sm:h-20">
                {[35, 48, 40, 64, 52, 76, 66, 88, 72, 92, 82, 96].map((height, index) => (
                  <div key={index} className="flex-1 rounded-t-sm bg-primary/15" style={{ height: `${height}%` }}>
                    <div className={cn("h-full rounded-t-sm", index > 7 ? "bg-primary" : "bg-primary/35")} style={{ height: `${Math.max(25, height - 18)}%` }} />
                  </div>
                ))}
              </div>
            </div>
            <div className="col-span-2 rounded-lg border border-border bg-card p-3">
              <p className="text-[8px] font-extrabold">Estado del catálogo</p>
              <div className="mx-auto mt-3 grid h-16 w-16 place-items-center rounded-full border-[7px] border-primary/20 border-t-primary border-r-primary">
                <div className="text-center"><p className="text-sm font-extrabold">92%</p><p className="text-[5px] text-muted-foreground">online</p></div>
              </div>
              <p className="mt-2 text-center text-[6px] text-muted-foreground">Inventario sincronizado</p>
            </div>
          </div>
          <div className="mt-2 rounded-lg border border-border bg-card p-3">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-[8px] font-extrabold">Últimos vehículos</p>
              <span className="text-[6px] font-bold text-primary">Ver inventario</span>
            </div>
            {inventoryRows.slice(0, 2).map((row) => (
              <div key={row.name} className="flex items-center gap-2 border-t border-border/70 py-1.5 first:border-0">
                <div className="grid h-6 w-8 place-items-center rounded bg-secondary"><Car className="h-3 w-3 text-primary" /></div>
                <div className="min-w-0 flex-1"><p className="truncate text-[7px] font-bold">{row.name}</p><p className="text-[6px] text-muted-foreground">{row.detail}</p></div>
                <span className="rounded-full bg-success/10 px-1.5 py-0.5 text-[5px] font-bold text-success-foreground">{row.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function WebsiteMockup({ className, industry = "concesionaria" }: { className?: string; industry?: IndustryKey }) {
  const realEstate = industry === "inmobiliaria";
  const commerce = industry === "comercio";
  const Icon = realEstate ? Building2 : commerce ? Package : Car;
  const itemNames = realEstate ? ["Casa en Barrio Norte", "Departamento céntrico"] : commerce ? ["Producto destacado", "Nuevo ingreso"] : ["Ford Focus Titanium", "Volkswagen Taos"];
  return (
    <div className={cn("overflow-hidden rounded-2xl border border-border bg-card shadow-panel", className)} aria-label="Vista ilustrativa de una página web conectada con LB Business">
      <div className="flex h-8 items-center gap-1.5 border-b border-border bg-muted/70 px-3">
        <span className="h-1.5 w-1.5 rounded-full bg-destructive/60" />
        <span className="h-1.5 w-1.5 rounded-full bg-warning/70" />
        <span className="h-1.5 w-1.5 rounded-full bg-success/70" />
        <div className="mx-auto h-4 w-1/2 rounded bg-background" />
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5"><div className="grid h-6 w-6 place-items-center rounded-md bg-primary"><Icon className="h-3 w-3 text-primary-foreground" /></div><span className="text-[8px] font-black">NORTE</span></div>
          <div className="hidden gap-3 text-[6px] font-semibold text-muted-foreground sm:flex"><span>Inicio</span><span>Catálogo</span><span>Nosotros</span><span>Contacto</span></div>
          <div className="rounded-md bg-primary px-2 py-1 text-[6px] font-bold text-primary-foreground">Contactanos</div>
        </div>
        <div className="mt-4 rounded-xl bg-dark-gradient p-4 text-surface-dark-foreground">
          <p className="text-[6px] font-bold uppercase tracking-widest text-brand-blue">Encontrá lo que buscás</p>
          <p className="mt-1 max-w-[12rem] text-sm font-extrabold leading-tight">{realEstate ? "Tu próxima propiedad te está esperando." : commerce ? "Todo nuestro catálogo, en un solo lugar." : "Tu próximo auto está más cerca de lo que pensás."}</p>
          <div className="mt-3 inline-flex rounded-md bg-card px-2 py-1 text-[6px] font-bold text-foreground">Explorar catálogo <ArrowUpRight className="ml-1 h-2 w-2" /></div>
        </div>
        <div className="mt-3 flex items-center justify-between"><p className="text-[8px] font-extrabold">Destacados</p><p className="text-[6px] font-bold text-primary">Ver todos</p></div>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {itemNames.map((name, index) => (
            <div key={name} className="overflow-hidden rounded-lg border border-border bg-card">
              <div className={cn("grid h-16 place-items-center", index === 0 ? "bg-secondary" : "bg-muted")}><Icon className="h-8 w-8 text-primary/45" /></div>
              <div className="p-2"><p className="truncate text-[7px] font-extrabold">{name}</p><p className="mt-1 text-[6px] text-muted-foreground">{realEstate ? "3 ambientes · 2 baños" : commerce ? "Disponible ahora" : "2021 · Automático"}</p><div className="mt-2 flex items-center justify-between"><span className="text-[7px] font-black text-primary">Ver detalle</span><MessageCircle className="h-2.5 w-2.5 text-success-foreground" /></div></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export type IndustryKey = "concesionaria" | "inmobiliaria" | "comercio";

export function IndustryMockup({ industry }: { industry: IndustryKey }) {
  const config = {
    concesionaria: {
      icon: Car,
      eyebrow: "INVENTARIO / VEHÍCULOS",
      title: "Ford Focus Titanium",
      subtitle: "2021 · Automático · 45.000 km",
      secondary: "Volkswagen Taos",
      label: "Catálogo online",
    },
    inmobiliaria: {
      icon: Building2,
      eyebrow: "INVENTARIO / PROPIEDADES",
      title: "Casa en Barrio Norte",
      subtitle: "3 ambientes · 2 baños · 120 m²",
      secondary: "Departamento céntrico",
      label: "Publicaciones",
    },
    comercio: {
      icon: Package,
      eyebrow: "INVENTARIO / PRODUCTOS",
      title: "Producto destacado",
      subtitle: "Fotografías · Precio · Disponibilidad",
      secondary: "Nuevo ingreso",
      label: "Catálogo conectado",
    },
  }[industry];
  const Icon = config.icon;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-muted/50 p-3 shadow-soft sm:p-5">
      <div className="absolute inset-0 grid-fade opacity-40" />
      <div className="relative rounded-xl border border-border bg-card p-4">
        <div className="flex items-center justify-between gap-3 border-b border-border pb-3">
          <div className="flex items-center gap-2"><div className="grid h-8 w-8 place-items-center rounded-lg bg-primary"><Icon className="h-4 w-4 text-primary-foreground" /></div><div><p className="text-[7px] font-bold tracking-wider text-muted-foreground">{config.eyebrow}</p><p className="mt-0.5 text-xs font-extrabold">Listado general</p></div></div>
          <div className="flex h-7 items-center gap-1 rounded-lg bg-primary px-2 text-[7px] font-bold text-primary-foreground"><Plus className="h-3 w-3" /> Agregar</div>
        </div>
        <div className="mt-3 flex items-center gap-2"><div className="flex h-8 flex-1 items-center gap-2 rounded-lg border border-border bg-muted/50 px-3 text-[7px] text-muted-foreground"><Search className="h-3 w-3" /> Buscar en el inventario</div><div className="flex h-8 items-center gap-1 rounded-lg border border-border px-2 text-[7px] font-semibold">Todos <ChevronDown className="h-2.5 w-2.5" /></div></div>
        {[config.title, config.secondary].map((name, index) => (
          <div key={name} className="mt-3 flex items-center gap-3 rounded-xl border border-border p-3">
            <div className={cn("grid h-16 w-20 shrink-0 place-items-center rounded-lg", index === 0 ? "bg-secondary" : "bg-muted")}><Icon className="h-8 w-8 text-primary/50" /></div>
            <div className="min-w-0 flex-1"><div className="flex items-center gap-1.5"><span className="rounded-full bg-success/10 px-1.5 py-0.5 text-[6px] font-bold text-success-foreground">{index === 0 ? "PUBLICADO" : "DISPONIBLE"}</span><Globe2 className="h-2.5 w-2.5 text-primary" /></div><p className="mt-2 truncate text-[10px] font-extrabold">{name}</p><p className="mt-1 truncate text-[7px] text-muted-foreground">{index === 0 ? config.subtitle : "Ficha completa · Fotografías · Contacto"}</p></div>
            <MoreHorizontal className="h-4 w-4 shrink-0 text-muted-foreground" />
          </div>
        ))}
        <div className="mt-3 flex items-center justify-between rounded-lg bg-success/10 px-3 py-2"><div className="flex items-center gap-2 text-[7px] font-bold text-success-foreground"><Check className="h-3 w-3" /> {config.label} actualizado</div><span className="text-[6px] text-success-foreground">Ahora</span></div>
      </div>
      <div className="relative ml-auto mt-3 flex w-10/12 items-center gap-3 rounded-xl border border-border bg-card p-3 shadow-soft">
        <div className="grid h-8 w-8 place-items-center rounded-full bg-accent"><Users className="h-4 w-4 text-primary" /></div>
        <div className="min-w-0 flex-1"><p className="text-[8px] font-extrabold">Nuevo cliente interesado</p><p className="mt-0.5 truncate text-[7px] text-muted-foreground">Consulta recibida desde la página web</p></div>
        <MessageCircle className="h-4 w-4 text-success-foreground" />
      </div>
    </div>
  );
}

export type ProductView = "dashboard" | "inventario" | "ficha" | "clientes" | "documentos" | "web";

const productViews: Record<Exclude<ProductView, "web">, { title: string; subtitle: string; icon: typeof Car; rows: { title: string; detail: string; status: string }[] }> = {
  dashboard: {
    title: "Resumen del negocio",
    subtitle: "La información importante, en un solo vistazo",
    icon: LayoutDashboard,
    rows: [
      { title: "Inventario disponible", detail: "Productos y publicaciones activas", status: "Actualizado" },
      { title: "Clientes interesados", detail: "Contactos para seguir trabajando", status: "En seguimiento" },
      { title: "Operaciones comerciales", detail: "Movimientos registrados", status: "Al día" },
    ],
  },
  inventario: {
    title: "Inventario",
    subtitle: "Administrá publicaciones, precios y disponibilidad",
    icon: Car,
    rows: inventoryRows.map((row) => ({ title: row.name, detail: row.detail, status: row.status })),
  },
  ficha: {
    title: "Ficha del vehículo",
    subtitle: "Toda la información de una publicación",
    icon: Car,
    rows: [
      { title: "Fotografías y características", detail: "Galería, precio, descripción y datos", status: "Completo" },
      { title: "Disponibilidad", detail: "Estado comercial de la unidad", status: "Publicado" },
      { title: "Interesados", detail: "Consultas vinculadas a esta ficha", status: "Vinculado" },
    ],
  },
  clientes: {
    title: "Clientes",
    subtitle: "Contactos e interesados organizados",
    icon: Users,
    rows: [
      { title: "Martín González", detail: "Interesado en Ford Focus Titanium", status: "Contactar" },
      { title: "Sofía Fernández", detail: "Consulta desde la página web", status: "Nuevo" },
      { title: "Julián Romero", detail: "Seguimiento comercial", status: "En curso" },
    ],
  },
  documentos: {
    title: "Documentación",
    subtitle: "Archivos del negocio siempre a mano",
    icon: FileText,
    rows: [
      { title: "Documentación del vehículo", detail: "Archivos asociados a la ficha", status: "Guardado" },
      { title: "Documentación comercial", detail: "Archivos vinculados a la operación", status: "Guardado" },
      { title: "Archivos de la empresa", detail: "Información centralizada", status: "Privado" },
    ],
  },
};

export function ProductTourMockup({ view }: { view: ProductView }) {
  if (view === "web") return <WebsiteMockup className="shadow-none" />;
  const config = productViews[view];
  const Icon = config.icon;
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <div className="flex min-w-0 items-center gap-3"><div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground"><Icon className="h-5 w-5" /></div><div className="min-w-0"><h3 className="truncate text-sm font-extrabold">{config.title}</h3><p className="mt-0.5 truncate text-[11px] text-muted-foreground">{config.subtitle}</p></div></div>
        <button type="button" tabIndex={-1} className="ml-3 hidden h-9 shrink-0 items-center gap-1.5 rounded-lg bg-primary px-3 text-[10px] font-bold text-primary-foreground sm:flex"><Plus className="h-3.5 w-3.5" /> Nuevo</button>
      </div>
      <div className="bg-muted/35 p-4 sm:p-5">
        <div className="flex items-center gap-2"><div className="flex h-10 flex-1 items-center gap-2 rounded-xl border border-border bg-card px-3 text-[10px] text-muted-foreground"><Search className="h-3.5 w-3.5" /> Buscar en {config.title.toLowerCase()}</div><div className="grid h-10 w-10 place-items-center rounded-xl border border-border bg-card"><ChevronDown className="h-4 w-4 text-muted-foreground" /></div></div>
        <div className="mt-3 space-y-2">
          {config.rows.map((row, index) => (
            <div key={row.title} className="flex items-center gap-3 rounded-xl border border-border bg-card p-3 sm:p-4">
              <div className={cn("grid h-11 w-11 shrink-0 place-items-center rounded-xl", index === 0 ? "bg-secondary text-primary" : "bg-muted text-muted-foreground")}><Icon className="h-5 w-5" /></div>
              <div className="min-w-0 flex-1"><p className="truncate text-xs font-extrabold">{row.title}</p><p className="mt-1 truncate text-[10px] text-muted-foreground">{row.detail}</p></div>
              <span className="hidden shrink-0 rounded-full bg-success/10 px-2 py-1 text-[8px] font-bold text-success-foreground sm:inline-flex">{row.status}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground" />
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-center gap-2 text-[9px] font-semibold text-muted-foreground"><MapPin className="h-3 w-3" /> Información centralizada en el espacio de tu empresa</div>
      </div>
    </div>
  );
}
