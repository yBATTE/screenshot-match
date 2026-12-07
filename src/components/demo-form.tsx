import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, Check, LoaderCircle } from "lucide-react";

import { submitDemoRequest } from "@/lib/demo-request.functions";
import { demoRequestSchema, type DemoRequestInput } from "@/lib/demo-schema";
import { siteConfig, whatsappUrl } from "@/config/site";

const fieldClass =
  "mt-2 h-12 w-full rounded-xl border border-input bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-primary";
const labelClass = "block text-sm font-bold text-foreground";
const errorClass = "mt-1.5 text-xs font-medium text-destructive";

export function DemoForm() {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState("");
  const submit = useServerFn(submitDemoRequest);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<DemoRequestInput>({
    resolver: zodResolver(demoRequestSchema),
    defaultValues: {
      name: "",
      company: "",
      email: "",
      phone: "",
      industry: "concesionaria",
      message: "",
      website: "",
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    setServerError("");
    try {
      const parsed = demoRequestSchema.parse(values);
      await submit({ data: parsed });
      reset();
      setSubmitted(true);
    } catch (error) {
      setServerError(error instanceof Error ? error.message : "No pudimos enviar tu solicitud. Intentá nuevamente.");
    }
  });

  if (submitted) {
    return (
      <div className="flex min-h-[32rem] flex-col items-center justify-center rounded-3xl border border-success/30 bg-success/10 p-8 text-center" role="status">
        <div className="grid h-16 w-16 place-items-center rounded-full bg-success text-success-foreground">
          <Check className="h-8 w-8" aria-hidden="true" />
        </div>
        <h3 className="mt-6 font-display text-2xl font-extrabold tracking-tight">Recibimos tu solicitud</h3>
        <p className="mt-3 max-w-sm text-sm leading-6 text-muted-foreground">
          Gracias por tu interés en LB Business. Tu pedido ya quedó registrado para que el equipo comercial pueda contactarte.
        </p>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline"
        >
          También podés escribirnos por WhatsApp
          <ArrowRight className="h-4 w-4" />
        </a>
        <button type="button" onClick={() => setSubmitted(false)} className="mt-5 text-xs font-semibold text-muted-foreground hover:text-foreground">
          Enviar otra solicitud
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-3xl border border-border bg-card p-5 shadow-panel sm:p-7" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="demo-name" className={labelClass}>Nombre y apellido</label>
          <input id="demo-name" autoComplete="name" className={fieldClass} placeholder="Ej. María Pérez" {...register("name")} />
          {errors.name && <p className={errorClass}>{errors.name.message}</p>}
        </div>
        <div>
          <label htmlFor="demo-company" className={labelClass}>Empresa</label>
          <input id="demo-company" autoComplete="organization" className={fieldClass} placeholder="Ej. Norte Automotores" {...register("company")} />
          {errors.company && <p className={errorClass}>{errors.company.message}</p>}
        </div>
        <div>
          <label htmlFor="demo-email" className={labelClass}>Email</label>
          <input id="demo-email" type="email" autoComplete="email" className={fieldClass} placeholder="nombre@empresa.com" {...register("email")} />
          {errors.email && <p className={errorClass}>{errors.email.message}</p>}
        </div>
        <div>
          <label htmlFor="demo-phone" className={labelClass}>Teléfono</label>
          <input id="demo-phone" type="tel" autoComplete="tel" className={fieldClass} placeholder="+54 9 11 ..." {...register("phone")} />
          {errors.phone && <p className={errorClass}>{errors.phone.message}</p>}
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="demo-industry" className={labelClass}>¿Qué tipo de negocio tenés?</label>
        <select id="demo-industry" className={fieldClass} {...register("industry")}>
          <option value="concesionaria">Concesionaria</option>
          <option value="inmobiliaria">Inmobiliaria</option>
          <option value="comercio">Comercio o empresa</option>
          <option value="otro">Otro</option>
        </select>
        {errors.industry && <p className={errorClass}>{errors.industry.message}</p>}
      </div>

      <div className="mt-4">
        <label htmlFor="demo-message" className={labelClass}>Contanos qué necesitás <span className="font-normal text-muted-foreground">(opcional)</span></label>
        <textarea id="demo-message" rows={3} className="mt-2 w-full resize-none rounded-xl border border-input bg-background p-4 text-sm placeholder:text-muted-foreground/70" placeholder="Quiero ordenar el inventario y actualizar mi web automáticamente..." {...register("message")} />
        {errors.message && <p className={errorClass}>{errors.message.message}</p>}
      </div>

      <div className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="demo-website">No completar</label>
        <input id="demo-website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      {serverError && <p className="mt-4 rounded-xl bg-destructive/10 p-3 text-sm font-medium text-destructive" role="alert">{serverError}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-5 inline-flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-4 text-sm font-extrabold text-primary-foreground shadow-button transition-all hover:-translate-y-0.5 hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? <LoaderCircle className="h-5 w-5 animate-spin" /> : <ArrowRight className="h-5 w-5" />}
        {isSubmitting ? "Enviando solicitud..." : "Solicitar una demostración"}
      </button>
      <p className="mt-3 text-center text-xs leading-5 text-muted-foreground">
        Sin compromiso. Al enviar aceptás nuestra <a href="/privacidad" className="underline hover:text-foreground">política de privacidad</a>.
      </p>
      <p className="sr-only">Contacto comercial: {siteConfig.email}</p>
    </form>
  );
}
