export type Project = {
  slug: string;
  category: string;
  name: string;
  url: string;
  image?: string;
  device: "desktop" | "mobile";
};

export const PROJECTS: Project[] = [
  {
    slug: "motocell",
    category: "Assistência Técnica",
    name: "MotoCell",
    url: "https://assistenciabruno.vercel.app/",
    image: "/assets/img/projeto-motocell.webp",
    device: "desktop",
  },
  {
    slug: "jaqueline",
    category: "Psicopedagogia",
    name: "Jaqueline Oliveira Almeida",
    url: "https://jaquelinepsicopedagoga-com-br.vercel.app/",
    image: "/assets/img/projeto-jaqueline.webp",
    device: "desktop",
  },
  {
    slug: "gabriela-dantas",
    category: "Odontologia",
    name: "Gabriela Dantas Odontologia",
    url: "https://odontologiagabrieladantas.vercel.app/",
    image: "/assets/img/projeto-gabriela-dantas.webp",
    device: "desktop",
  },
  {
    slug: "aline-santos",
    category: "Advocacia",
    name: "Aline Santos Advocacia",
    url: "https://advogadaaline.vercel.app/",
    image: "/assets/img/projeto-aline-santos.webp",
    device: "desktop",
  },
  {
    slug: "agrotech",
    category: "Agronegócio",
    name: "AgroTech",
    url: "https://agricultor.vercel.app/",
    image: "/assets/img/projeto-agrotech.webp",
    device: "desktop",
  },
  {
    slug: "barbearia",
    category: "Barbearia",
    name: "BR Barbearia",
    url: "https://barbeariabrpenha-main-1.vercel.app/",
    image: "/assets/img/projeto-barbearia.webp",
    device: "desktop",
  },
  {
    slug: "confeitaria",
    category: "Confeitaria",
    name: "Lucy Confeitaria",
    url: "https://confeitarialucy.vercel.app/",
    image: "/assets/img/projeto-confeitaria.webp",
    device: "desktop",
  },
  {
    slug: "micro-juliana",
    category: "Micropigmentação",
    name: "Juliana Oliveira",
    url: "https://microjuliana.vercel.app/",
    image: "/assets/img/projeto-micro-juliana.webp",
    device: "desktop",
  },
  {
    slug: "kebronze",
    category: "Bronzeamento",
    name: "KeBronze",
    url: "https://kebronze01.vercel.app/",
    image: "/assets/img/projeto-kebronze.webp",
    device: "desktop",
  },
];
