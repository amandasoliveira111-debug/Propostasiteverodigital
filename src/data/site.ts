export const NAV_LINKS = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Projetos", href: "#projetos" },
  { label: "Como funciona", href: "#como-funciona" },
  { label: "Oferta", href: "#oferta" },
  { label: "Contato", href: "#contato" },
];

export const WHATSAPP_NUMBERS = [
  { label: "+55 11 96012-1500", digits: "5511960121500" },
  { label: "+55 11 98352-5537", digits: "5511983525537" },
];

export const PRIMARY_WHATSAPP = WHATSAPP_NUMBERS[0];

export const INSTAGRAM_URL = "https://www.instagram.com/verodigital_oficial/";
export const TRAFFIC_LANDING_URL =
  "https://propostabrunomagliarelli-main.vercel.app/";

export function waLink(message: string, number = PRIMARY_WHATSAPP.digits) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WA_MESSAGE =
  "Olá! Vim pelo site da Vero Digital e quero criar meu site profissional.";
