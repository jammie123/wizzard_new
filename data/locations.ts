export interface Location {
  id: string
  address: string
  city: string
  postalCode: string
  country: string
  region?: string
}

export const locations: Location[] = [
  { id: "1", address: "Václavské náměstí 1", city: "Praha", postalCode: "110 00", country: "Česká republika", region: "Praha" },
  { id: "2", address: "Národní 25", city: "Praha", postalCode: "110 00", country: "Česká republika", region: "Praha" },
  { id: "3", address: "Masarykova 15", city: "Brno", postalCode: "602 00", country: "Česká republika", region: "Jihomoravský kraj" },
  { id: "4", address: "Nerudova 8", city: "Brno", postalCode: "602 00", country: "Česká republika", region: "Jihomoravský kraj" },
  { id: "5", address: "Hlavní 42", city: "Ostrava", postalCode: "702 00", country: "Česká republika", region: "Moravskoslezský kraj" },
  { id: "6", address: "Nádražní 7", city: "Ostrava", postalCode: "702 00", country: "Česká republika", region: "Moravskoslezský kraj" },
  { id: "7", address: "Dlouhá 123", city: "Plzeň", postalCode: "301 00", country: "Česká republika", region: "Plzeňský kraj" },
  { id: "8", address: "Klatovská 45", city: "Plzeň", postalCode: "301 00", country: "Česká republika", region: "Plzeňský kraj" },
  { id: "9", address: "Husova 12", city: "Liberec", postalCode: "460 01", country: "Česká republika", region: "Liberecký kraj" },
  { id: "10", address: "Nerudova 3", city: "Liberec", postalCode: "460 01", country: "Česká republika", region: "Liberecký kraj" },
  { id: "11", address: "Masarykova 67", city: "Olomouc", postalCode: "779 00", country: "Česká republika", region: "Olomoucký kraj" },
  { id: "12", address: "Dolní náměstí 5", city: "Olomouc", postalCode: "779 00", country: "Česká republika", region: "Olomoucký kraj" },
  { id: "13", address: "Hlavní třída 89", city: "Ústí nad Labem", postalCode: "400 01", country: "Česká republika", region: "Ústecký kraj" },
  { id: "14", address: "Mírové náměstí 12", city: "Ústí nad Labem", postalCode: "400 01", country: "Česká republika", region: "Ústecký kraj" },
  { id: "15", address: "Nerudova 34", city: "České Budějovice", postalCode: "370 01", country: "Česká republika", region: "Jihočeský kraj" },
  { id: "16", address: "Lannova 7", city: "České Budějovice", postalCode: "370 01", country: "Česká republika", region: "Jihočeský kraj" },
  { id: "17", address: "Hradební 23", city: "Hradec Králové", postalCode: "500 02", country: "Česká republika", region: "Královéhradecký kraj" },
  { id: "18", address: "Velké náměstí 8", city: "Hradec Králové", postalCode: "500 02", country: "Česká republika", region: "Královéhradecký kraj" },
  { id: "19", address: "Zelný trh 15", city: "Brno", postalCode: "602 00", country: "Česká republika", region: "Jihomoravský kraj" },
  { id: "20", address: "Malostranské náměstí 25", city: "Praha", postalCode: "118 00", country: "Česká republika", region: "Praha" }
] 