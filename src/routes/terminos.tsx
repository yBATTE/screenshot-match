import { createFileRoute } from "@tanstack/react-router";

import { LegalPage, LegalSection } from "@/components/legal-page";

export const Route = createFileRoute("/terminos")({
  component: TermsPage,
  head: () => ({
    meta: [
      { title: "Términos y condiciones — LB Business" },
      { name: "description", content: "Condiciones generales de uso de la página comercial y de las solicitudes de demostración de LB Business." },
      { property: "og:title", content: "Términos y condiciones — LB Business" },
      { property: "og:description", content: "Condiciones generales de la página comercial de LB Business." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/terminos" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/terminos" }],
  }),
});

function TermsPage() {
  return (
    <LegalPage eyebrow="Información legal" title="Términos y condiciones" introduction="Estas condiciones regulan el uso de esta página comercial y las solicitudes de contacto sobre LB Business.">
      <LegalSection title="1. Objeto"><p>Esta página presenta las funciones y el servicio de LB Business. Las solicitudes enviadas mediante el formulario o WhatsApp constituyen consultas comerciales y no generan por sí mismas una contratación.</p></LegalSection>
      <LegalSection title="2. Información del producto"><p>Procuramos que la descripción de las funciones disponibles sea clara y actualizada. Las imágenes del panel y de las páginas web son representaciones ilustrativas y pueden variar según la configuración de cada empresa.</p></LegalSection>
      <LegalSection title="3. Propuestas y contratación"><p>El alcance del servicio, los importes, los plazos y las condiciones específicas se establecen en una propuesta personalizada. Ningún precio o alcance se presume a partir de esta página.</p></LegalSection>
      <LegalSection title="4. Acceso de clientes"><p>El acceso a la plataforma de gestión está reservado a clientes con credenciales habilitadas. Cada empresa es responsable de custodiar sus accesos y de la información que administra en su propio espacio.</p></LegalSection>
      <LegalSection title="5. Propiedad intelectual"><p>La identidad de LB Business, el contenido de esta página y el software desarrollado por LB CodeWorks no pueden reproducirse con fines comerciales sin autorización.</p></LegalSection>
      <LegalSection title="6. Modificaciones"><p>Podemos actualizar esta página y estas condiciones para reflejar cambios en el producto o en el servicio. La versión publicada es la vigente para esta página comercial.</p></LegalSection>
    </LegalPage>
  );
}
