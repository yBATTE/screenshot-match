import { createFileRoute } from "@tanstack/react-router";

import { LandingPage } from "@/components/landing-page";

export const Route = createFileRoute("/")({
  component: LandingPage,
  head: () => ({
    meta: [
      { title: "LB Business — Todo tu negocio, conectado" },
      { name: "description", content: "Gestioná inventario, clientes, ventas y documentación, y publicá todo automáticamente en tu página web con LB Business." },
      { property: "og:title", content: "LB Business — Todo tu negocio, conectado" },
      { property: "og:description", content: "La plataforma que centraliza tu gestión y mantiene tu página web siempre actualizada." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});
