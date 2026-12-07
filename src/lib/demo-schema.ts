import { z } from "zod";

export const industries = ["concesionaria", "inmobiliaria", "comercio", "otro"] as const;

export const demoRequestSchema = z.object({
  name: z.string().trim().min(2, "Ingresá tu nombre").max(100, "Usá hasta 100 caracteres"),
  company: z.string().trim().min(2, "Ingresá el nombre de tu empresa").max(120, "Usá hasta 120 caracteres"),
  email: z.string().trim().email("Ingresá un email válido").max(255, "Usá hasta 255 caracteres"),
  phone: z
    .string()
    .trim()
    .min(8, "Ingresá un teléfono válido")
    .max(30, "Usá hasta 30 caracteres")
    .regex(/^[+\d\s()-]+$/, "Usá solo números y caracteres telefónicos"),
  industry: z.enum(industries, "Seleccioná una industria"),
  message: z.string().trim().max(1000, "Usá hasta 1000 caracteres").default(""),
  website: z.string().max(0).default(""),
});

export type DemoRequestInput = z.input<typeof demoRequestSchema>;
export type DemoRequestData = z.output<typeof demoRequestSchema>;
