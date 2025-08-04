export interface JobBoard {
  id: string
  name: string
  description: string
  priceRange: string
  portal: 'jobs-cz' | 'prace-cz' | 'profesia-sk' | 'startupjobs-cz' | 'karierky' | 'intranet' | 'internallink' | 'export'
  language: "cs" | "sk" | "pl" | "hu" | "de" | "fr" | "es" | "it"
}

export const jobboards: JobBoard[] = [
  {
    id: "jobs-cz",
    name: "Jobs.cz",
    description: "Leading Czech job portal with millions of visitors monthly",
    priceRange: "€50 - €200",
    portal: "jobs-cz",
    language: "cs",
  },
  {
    id: "prace-cz",
    name: "Prace.cz",
    description: "Popular Czech employment website with diverse job categories",
    priceRange: "€40 - €180",
    portal: "prace-cz",
    language: "cs",
  },
  {
    id: "profesia-sk",
    name: "Profesia.sk",
    description: "Slovakia's premier job search platform",
    priceRange: "€45 - €190",
    portal: "profesia-sk",
    language: "sk",
  },
  {
    id: "startupjobs-cz",
    name: "StartupJobs.cz",
    description: "Specialized platform for startup and tech positions",
    priceRange: "€60 - €250",
    portal: "startupjobs-cz",
    language: "cs",
  },
  {
    id: "karierky",
    name: "Karierky",
    description: "Modern job portal with advanced matching features",
    priceRange: "€35 - €150",
    portal: "karierky",
    language: "sk",
  },
  {
    id: "intranet",
    name: "Intranet",
    description: "Internal company job board",
    priceRange: "€0 - €50",
    portal: "intranet",
    language: "cs",
  },
  {
    id: "internallink",
    name: "Internal Link",
    description: "Direct link to company career page",
    priceRange: "€0 - €25",
    portal: "internallink",
    language: "cs",
  },
  {
    id: "export",
    name: "Export",
    description: "Export job posting data",
    priceRange: "€10 - €30",
    portal: "export",
    language: "cs",
  },
] 