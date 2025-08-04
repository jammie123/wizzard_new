export interface ExtraService {
  id: string
  name: string
  description: string
  price: string
}

export const extraServices: ExtraService[] = [
  {
    id: "premium-highlight",
    name: "Prémiové zvýraznění",
    description: "Zvýrazněte vaši nabídku práce prémiovým zvýrazněním",
    price: "€25",
  },
  {
    id: "top-position",
    name: "Top pozice",
    description: "Udržte vaši nabídku na vrcholu výsledků vyhledávání po dobu 7 dnů",
    price: "€40",
  },
  {
    id: "social-media",
    name: "Sociální sítě",
    description: "Propagujte vaši nabídku práce napříč sociálními sítěmi",
    price: "€30",
  },
  {
    id: "urgent-badge",
    name: "Urgentní odznak",
    description: "Přidejte urgentní odznak pro okamžitou pozornost",
    price: "€15",
  },
] 