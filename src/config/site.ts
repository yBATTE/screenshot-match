export const siteConfig = {
  name: "LB Business",
  developer: "LB CodeWorks",
  loginUrl: "https://dashboard.lbcodeworks.com.ar/",
  developerUrl: "https://lbcodeworks.com.ar/",
  instagramUrl: "https://instagram.com/codeworkslb",
  email: "lbcodeworks@gmail.com",
  whatsappNumber: "5491131897037",
  whatsappDisplay: "+54 9 11 3189-7037",
  whatsappMessage:
    "Hola, quiero conocer LB Business y solicitar una demostración para mi negocio.",
} as const;

export const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`;

export const navigation = [
  { label: "Inicio", href: "#inicio" },
  { label: "Funcionalidades", href: "#funcionalidades" },
  { label: "Soluciones", href: "#soluciones" },
  { label: "Cómo funciona", href: "#como-funciona" },
  { label: "Preguntas frecuentes", href: "#preguntas" },
] as const;
