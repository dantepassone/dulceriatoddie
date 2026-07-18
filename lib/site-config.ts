export const siteConfig = {
  name: "Dulcería Toddie",
  domain: "https://dulceriatoddie.com.ar",
  email: "alexiamendoza460@gmail.com",
  instagramHandle: "@dulceria.toddie",
  instagramUrl: "https://www.instagram.com/dulceria.toddie/",
  instagramStoriesUrl: "https://www.instagram.com/stories/dulceria.toddie/",
  whatsappNumber: "5492245409371",
  location: "Dolores, Provincia de Buenos Aires",
} as const;

export const whatsappMessages = {
  general: "¡Hola Dulcería Toddie! 😊",
  order: "Hola, vi la página de Dulcería Toddie y quiero hacer un pedido.",
  event:
    "Hola, vi la página de Dulcería Toddie y quiero consultar por un pedido para un evento.",
} as const;

export function whatsappUrl(
  message: string = whatsappMessages.general,
): string {
  return `https://api.whatsapp.com/send?phone=${siteConfig.whatsappNumber}&text=${encodeURIComponent(message)}`;
}
