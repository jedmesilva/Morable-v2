export const USER = { name: "Ana", initials: "A" };

export const PLAN = {
  name: "Confort",
  rechargePerMonth: 9000,
  balance: 1700,
  renewalDate: "01/05/2026",
};

export const PROPERTIES = [
  {
    id: 1,
    name: "Apt. Jardins",
    city: "São Paulo",
    address: "Rua Augusta, 1204 · Jardins",
    type: "residencia" as const,
    creditsPerDay: 80,
    img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&q=80",
  },
  {
    id: 2,
    name: "Casa Ipanema",
    city: "Rio de Janeiro",
    address: "Rua Vinícius de Moraes, 52 · Ipanema",
    type: "estadia" as const,
    creditsPerDay: 140,
    img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&q=80",
  },
];

export const SERVICES = [
  {
    category: "Imóvel",
    items: [
      { label: "Pintura", icon: "framing-corners" as const },
      { label: "Elétrica", icon: "zap" as const },
      { label: "Hidráulica", icon: "droplets" as const },
      { label: "Limpeza", icon: "sparkles" as const },
    ],
  },
  {
    category: "Contratação",
    items: [
      { label: "Internet", icon: "wifi" as const },
      { label: "TV a cabo", icon: "tv-2" as const },
      { label: "Seguro", icon: "shield" as const },
      { label: "Alarme", icon: "bell" as const },
    ],
  },
  {
    category: "Mudança",
    items: [
      { label: "Embalagem", icon: "package" as const },
      { label: "Transporte", icon: "truck" as const },
      { label: "Montagem", icon: "wrench" as const },
      { label: "Desmontagem", icon: "x-circle" as const },
    ],
  },
];

export const CREDIT_HISTORY = [
  { id: 1, property: "Apt. Jardins", type: "residencia" as const, date: "Hoje", credits: -80, balance: 1700 },
  { id: 2, property: "Casa Ipanema", type: "estadia" as const, date: "Hoje", credits: -140, balance: 1780 },
  { id: 3, property: "Apt. Jardins", type: "residencia" as const, date: "Ontem", credits: -80, balance: 1920 },
  { id: 4, property: "Casa Ipanema", type: "estadia" as const, date: "Ontem", credits: -140, balance: 2000 },
  { id: 5, property: "Apt. Jardins", type: "residencia" as const, date: "02/04", credits: -80, balance: 2140 },
  { id: 6, property: "Recarga mensal", type: "recarga" as const, date: "01/04", credits: +9000, balance: 2220 },
  { id: 7, property: "Apt. Jardins", type: "residencia" as const, date: "31/03", credits: -80, balance: -700 },
  { id: 8, property: "Créditos avulsos", type: "recarga" as const, date: "28/03", credits: +500, balance: -620 },
];

export const AVAILABLE_PLANS = [
  { name: "Basic", credits: 3000, price: "R$ 499", priceNum: 499 },
  { name: "Essential", credits: 5000, price: "R$ 799", priceNum: 799 },
  { name: "Confort", credits: 9000, price: "R$ 1.499", priceNum: 1499 },
  { name: "Premium", credits: 12000, price: "R$ 1.999", priceNum: 1999 },
  { name: "Elite", credits: 30000, price: "R$ 4.999", priceNum: 4999 },
  { name: "Ultra", credits: 60000, price: "R$ 9.999", priceNum: 9999 },
  { name: "Personalizado", credits: null, price: null, priceNum: null },
];

export const PLAN_BENEFITS = [
  { icon: "home" as const, label: "Troque de imóvel quando quiser" },
  { icon: "shield" as const, label: "Sem fiança ou seguro" },
  { icon: "arrow-left-right" as const, label: "Sem novo contrato a cada mudança" },
  { icon: "coins" as const, label: "Créditos válidos em todos os imóveis" },
];

export const PROPERTY_ACTIONS = [
  { label: "Chamado", icon: "bell" as const, special: null },
  { label: "Upgrade", icon: "star" as const, special: "upgrade" as const },
  { label: "Downgrade", icon: "chevron-down" as const, special: "downgrade" as const },
  { label: "Trocar", icon: "arrow-left-right" as const, special: null },
];
