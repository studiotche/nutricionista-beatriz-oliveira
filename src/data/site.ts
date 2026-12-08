// Fontes dos dados (consultadas em dez/2026):
// - Perfil no Google ("Nutricionista Beatriz Oliveira"): endereço no bairro São José, em Sapucaia do Sul, telefone,
//   horários, acessibilidade, formas de pagamento, nota 5,0 (23 avaliações), depoimentos, a foto do logo na parede
//   do consultório e a foto dela na avaliação física.
// - Página de links (msha.ke/nutribeaollvr_): apresentação ("comer sem ficar presa a um papel", nutrição
//   individualizada e simplificada), especializações (Comportamento Alimentar, Obesidade com ênfase em emagrecimento
//   e Transtornos Alimentares), WhatsApp, e-mail e o retrato dela de jaleco.
// - Identidade visual: o logo da parede (script em verde-sálvia + "NUTRICIONISTA"), com as cores ajustadas à foto do hero
//   (pêssego da parede, verde da planta e cobre da cadeira).

const googleProfile =
  "https://www.google.com/maps/place/Nutricionista+Beatriz+Oliveira/@-29.8116885,-51.1412842,17z/data=!4m6!3m5!1s0x95196f76cf0500d3:0x279c04585d32a44f!8m2!3d-29.8116885!4d-51.1412842!16s%2Fg%2F11ss8d0vxk";

export const site = {
  name: "Beatriz Oliveira",
  shortName: "Nutri Bea",
  role: "Nutricionista",
  fullRole: "Nutricionista em comportamento alimentar e emagrecimento",
  city: "Sapucaia do Sul",
  state: "RS",
  region: "Sapucaia do Sul · São José",
  neighborhood: "bairro São José",
  // TODO: confirmar o número do CRN com a profissional (fica de fora do site enquanto vazio).
  crn: "",
  credentials:
    "Nutricionista · Especialização em Comportamento Alimentar, Obesidade com ênfase em emagrecimento e Transtornos Alimentares",
  phoneDisplay: "(84) 98809-7346",
  phoneLink: "5584988097346",
  telLink: "tel:+5584988097346",
  email: "bea1oliveira2@gmail.com",
  // O perfil @nutribeaollvr_ (linkado na página dela) aparece como indisponível no Instagram: fica de fora enquanto vazio.
  instagram: "",
  youtube: "",
  tiktok: "",
  threads: "",
  facebook: "",
  doctoralia: "",
  googleReview: "",
  hours: [
    { days: "Segunda a quarta e sexta", time: "9h às 20h" },
    { days: "Quinta", time: "9h às 17h" },
    { days: "Sábado", time: "9h às 12h" },
  ],
  hoursSchema: [
    { days: ["Monday", "Tuesday", "Wednesday", "Friday"], opens: "09:00", closes: "20:00" },
    { days: ["Thursday"], opens: "09:00", closes: "17:00" },
    { days: ["Saturday"], opens: "09:00", closes: "12:00" },
  ],
  googleProfile,
  googleRating: {
    score: "5,0",
    count: 23,
  },
  geo: {
    latitude: -29.8116885,
    longitude: -51.1412842,
  },
  streetAddress: "R. Maj. de Souza Lima, 805",
  postalCode: "93218-320",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=-29.8116885,-51.1412842&z=17&hl=pt-BR&output=embed",
  mapsUrl: googleProfile,
  seo: {
    title: "Nutricionista em Sapucaia do Sul | Beatriz Oliveira · Comportamento Alimentar e Emagrecimento",
    description:
      "Nutricionista em Sapucaia do Sul/RS. Beatriz Oliveira: comportamento alimentar, obesidade e emagrecimento e transtornos alimentares, com nutrição individualizada e simplificada. Consultório no bairro São José.",
    url: "https://studiotche.github.io/nutricionista-beatriz-oliveira/",
    // Imagem de compartilhamento própria: o fundo do hero é largo e cortaria mal nas prévias de link.
    ogImage: "/assets/images/og-beatriz-oliveira.webp",
  },
  hero: {
    eyebrow: "Comportamento alimentar e emagrecimento · Sapucaia do Sul",
    title: "Nutricionista em Sapucaia do Sul, Beatriz Oliveira",
    titleHighlight: "Beatriz Oliveira",
    floatingKicker: "Aprenda a comer",
    floatingTitle: "sem ficar presa à dieta.",
    description:
      "Já tentou de tudo e não teve resultado? Com uma nutrição individualizada e simplificada, você aprende a comer sem ficar presa a um papel, com acompanhamento de perto no consultório do bairro São José.",
  },
  about: {
    eyebrow: "Muito prazer, sou a Bea!",
    title: "Nutrição individualizada e simplificada",
    titleHighlight: "e simplificada",
    paragraphs: [
      "Sou Beatriz Oliveira, nutricionista especializada em Comportamento Alimentar, Obesidade com ênfase em emagrecimento e Transtornos Alimentares.",
      "Meu principal objetivo é te ensinar a comer sem ficar presa a um papel. Acredito em uma nutrição individualizada e simplificada, montada a partir das coisas que você gosta de comer, com metas que cabem na sua rotina e sem passar fome.",
      "Atendo no meu consultório no bairro São José, em Sapucaia do Sul, e acompanho cada paciente de perto também entre as consultas. Será um prazer te guiar durante o seu processo: vamos fazer isso juntos?",
    ],
    monogram: "BO",
    monogramCaption: "comer sem ficar presa à dieta",
  },
  trust: [
    "Especialista em comportamento alimentar",
    "Acompanhamento mensal pelo aplicativo",
    "Nota 5,0 em 23 avaliações no Google",
  ],
  // Textos alternativos das quatro imagens que mudam por cliente.
  alts: {
    hero: "Nutricionista Beatriz Oliveira, de jaleco branco, sentada em uma cadeira de madeira",
    about: "Nutricionista Beatriz Oliveira, de jaleco branco, sentada em uma cadeira de madeira",
    consultorio:
      "Logo da nutricionista Beatriz Oliveira em letras verdes na parede do consultório, com os ícones de melancia, DNA e mente",
    atendimento: "Nutricionista Beatriz Oliveira, de jaleco, durante a avaliação física de uma paciente",
  },
  assets: {
    logo: "/assets/images/logo-nutricionista-beatriz-oliveira.svg",
    logoWhite: "/assets/images/logo-nutricionista-beatriz-oliveira-branco.svg",
    hero: "/assets/images/hero-beatriz-oliveira.webp",
    heroMobile: "/assets/images/hero-mobile-beatriz-oliveira.webp",
    about: "/assets/images/sobre-beatriz-oliveira.webp",
    processBg: "/assets/images/fundo-folhas-beatriz-oliveira.webp",
    favicon: "/assets/images/favicon-beatriz-oliveira.webp",
    consultorio: "/assets/images/consultorio-beatriz-oliveira.webp",
    atendimento: "/assets/images/atendimento-beatriz-oliveira.webp",
  },
} as const;

export const specialties = [
  {
    number: "01",
    icon: "/assets/images/maca.svg",
    title: "Emagrecimento e Obesidade",
    text: "Emagrecimento com metas reais e sem passar fome: um plano feito com os alimentos que você gosta, ajustado a cada etapa do processo.",
  },
  {
    number: "02",
    icon: "/assets/images/folha.svg",
    title: "Comportamento Alimentar",
    text: "Para quem já tentou de tudo: entender a sua relação com a comida para aprender a comer bem sem depender de uma dieta no papel.",
  },
  {
    number: "03",
    icon: "/assets/images/pessoas.svg",
    title: "Transtornos Alimentares",
    text: "Um acompanhamento acolhedor e cuidadoso, com orientação nutricional individualizada para cada história.",
  },
] as const;

export const pillars = [
  {
    title: "Consulta completa",
    text: "Uma conversa detalhada para entender a sua rotina, as suas limitações e o que você gosta de comer, com avaliação física no consultório.",
    icon: "/assets/images/pessoas.svg",
  },
  {
    title: "Plano individualizado",
    text: "Um planejamento nutricional simples de seguir, com metas que atingem o seu objetivo sem passar fome.",
    icon: "/assets/images/alvo.svg",
  },
  {
    title: "Acompanhamento pelo aplicativo",
    text: "Você registra as refeições no aplicativo, a Beatriz avalia e orienta, e as dúvidas são respondidas a qualquer momento.",
    icon: "/assets/images/pagina.svg",
  },
] as const;

// Avaliações reais do perfil da Beatriz no Google (nota 5,0 · 23 avaliações).
// Textos dos pacientes, só com ajustes de pontuação e digitação, e sem os emojis.
export const testimonials: {
  name: string;
  city?: string;
  dateTime?: string;
  text: string;
  profile?: string;
}[] = [
  {
    name: "Carolina Soares",
    text: "Que trabalho impecável, super atencioso! Entende nossas limitações e cria a dieta exatamente baseada nas coisas que você gosta de comer. Fora que ela te deixa super à vontade no consultório.",
    profile: site.googleProfile,
  },
  {
    name: "Thabata Moretti",
    text: "Uma profissional excelente, muito atenciosa no seu atendimento. Ela faz o acompanhamento mensal da dieta através de um aplicativo para ver se você está fazendo da forma certa, vai te auxiliando e te responde a qualquer momento que você tiver dúvidas.",
    profile: site.googleProfile,
  },
  {
    name: "Daniel Fogaça Leal",
    text: "Profissional que passa muita segurança e empatia. Suas orientações são claras, realistas e realmente funcionam. Estou muito satisfeito com o acompanhamento.",
    profile: site.googleProfile,
  },
  {
    name: "Daniele Grassi de Mello",
    text: "Excepcional! Muito mais que uma consulta. A Beatriz é uma profissional e tanto! O cuidado em cada detalhe faz toda a diferença.",
    profile: site.googleProfile,
  },
  {
    name: "Janaina Rogério",
    text: "Super profissional, competente, atenta aos detalhes. Foi a minha primeira experiência com uma nutricionista e fiquei bastante satisfeita: superou as minhas expectativas.",
    profile: site.googleProfile,
  },
  {
    name: "Joice Magali Rosa Pes",
    text: "Excelente profissional, atenciosa e com metas que atingem nossos objetivos sem passar fome.",
    profile: site.googleProfile,
  },
];

export const locations = [
  {
    city: "Sapucaia do Sul",
    address: "R. Maj. de Souza Lima, 805",
    district: "São José · Sapucaia do Sul/RS · CEP 93218-320",
    note: "Banheiro e estacionamento com acessibilidade para cadeira de rodas",
    type: "Presencial · Hora marcada",
  },
] as const;

export const faqs = [
  [
    "Onde acontecem as consultas?",
    "No consultório da R. Maj. de Souza Lima, 805, no bairro São José, em Sapucaia do Sul/RS. O local tem banheiro e estacionamento com acessibilidade para cadeira de rodas.",
  ],
  [
    "Quais são os dias e horários?",
    "Segunda, terça, quarta e sexta, das 9h às 20h; quinta, das 9h às 17h; e sábado, das 9h às 12h, sempre com hora marcada.",
  ],
  [
    "Como faço para agendar?",
    `É só chamar no WhatsApp ${site.phoneDisplay} e escolher o melhor horário para a sua consulta.`,
  ],
  [
    "Vou precisar passar fome ou cortar tudo o que gosto?",
    "Não. O plano é montado a partir das coisas que você gosta de comer, com metas realistas, e o objetivo é te ensinar a comer bem sem ficar presa a uma dieta no papel.",
  ],
  [
    "Como funciona o acompanhamento entre as consultas?",
    "Pelo aplicativo, você registra as suas refeições e a Beatriz avalia e faz as observações; o acompanhamento da dieta é mensal e as dúvidas podem ser tiradas a qualquer momento.",
  ],
  [
    "Quais são as formas de pagamento?",
    "No consultório, você pode pagar com cartão de crédito, de débito ou por aproximação. Os valores da consulta e do acompanhamento são informados pelo WhatsApp.",
  ],
] as const;

export const whatsappUrl = `https://wa.me/${site.phoneLink}?text=${encodeURIComponent("Olá, Beatriz! Gostaria de mais informações para agendar uma consulta.")}`;
