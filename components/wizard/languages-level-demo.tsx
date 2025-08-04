import { useState } from "react"
import { LanguagesLevel } from "./languages-level"

interface LanguageLevel {
  id: string
  language: string
  level: string
}

export function LanguagesLevelDemo() {
  const [languages, setLanguages] = useState<LanguageLevel[]>([
    {
      id: "lang-1",
      language: "czech",
      level: "native"
    },
    {
      id: "lang-2", 
      language: "english",
      level: "advanced"
    }
  ])

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Ukázka komponenty LanguagesLevel</h2>
      
      <LanguagesLevel
        value={languages}
        onChange={setLanguages}
        label="Jazykové znalosti kandidáta"
      />

      <div className="mt-8 p-4 bg-muted rounded-md">
        <h3 className="font-semibold mb-2">Aktuální data:</h3>
        <pre className="text-sm overflow-auto">
          {JSON.stringify(languages, null, 2)}
        </pre>
      </div>
    </div>
  )
} 