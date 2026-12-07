import { createFileRoute } from "@tanstack/react-router";

import { LegalPage, LegalSection } from "@/components/legal-page";

export const Route = createFileRoute("/privacidad")({
  component: PrivacyPage,
  head: () => ({
    meta: [
      { title: "Política de privacidad — LB Business" },
      { name: "description", content: "Conocé cómo LB Business y LB CodeWorks tratan los datos enviados mediante el formulario comercial." },
      { property: "og:title", content: "Política de privacidad — LB Business" },
      { property: "og:description", content: "Información clara sobre el uso y la protección de tus datos de contacto." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/privacidad" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/privacidad" }],
  }),
});

function PrivacyPage() {
  return (
    <LegalPage eyebrow="Información legal" title="Política de privacidad" introduction="Queremos que sepas qué datos pedimos, para qué los usamos y cómo podés ejercer tus derechos.">
      <LegalSection title="1. Responsable de los datos"><p>LB CodeWorks es responsable del tratamiento de los datos personales enviados a través de esta página de LB Business.</p></LegalSection>
      <LegalSection title="2. Datos que recopilamos"><p>Cuando solicitás una demostración o una propuesta, podemos recibir tu nombre, empresa, email, teléfono, industria y el mensaje que decidas compartir. No pedimos información financiera ni contraseñas mediante este formulario.</p></LegalSection>
      <LegalSection title="3. Para qué usamos la información"><p>Usamos estos datos únicamente para responder tu consulta, coordinar una demostración, preparar una propuesta y dar seguimiento a la relación comercial que solicitaste. No vendemos tus datos personales.</p></LegalSection>
      <LegalSection title="4. Conservación y seguridad"><p>Las solicitudes se almacenan de forma privada y con acceso restringido. Conservamos la información durante el tiempo necesario para gestionar tu consulta y cumplir obligaciones legales aplicables.</p></LegalSection>
      <LegalSection title="5. Tus derechos"><p>Podés solicitar el acceso, la corrección o la eliminación de tus datos escribiendo a nuestros canales de contacto. También podés pedir que dejemos de enviarte comunicaciones comerciales.</p></LegalSection>
      <LegalSection title="6. Servicios y enlaces externos"><p>Los botones de acceso a clientes, WhatsApp, Instagram y LB CodeWorks dirigen a servicios externos. Su tratamiento de datos se rige por las políticas de cada plataforma.</p></LegalSection>
    </LegalPage>
  );
}
