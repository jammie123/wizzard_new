import { useState, useEffect } from "react"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Plus, X, ChevronDown } from "lucide-react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface LanguageLevel {
  id: string
  language: string
  level: string
}

interface LanguagesLevelProps {
  value: LanguageLevel[]
  onChange: (value: LanguageLevel[]) => void
  label?: string
  className?: string
}

const LANGUAGE_OPTIONS = [
  { value: "czech", label: "Čeština" },
  { value: "english", label: "Angličtina" },
  { value: "german", label: "Němčina" },
  { value: "french", label: "Francouzština" },
  { value: "spanish", label: "Španělština" },
  { value: "italian", label: "Italština" },
  { value: "russian", label: "Ruština" },
  { value: "polish", label: "Polština" },
  { value: "slovak", label: "Slovenština" },
  { value: "hungarian", label: "Maďarština" },
  { value: "other", label: "Jiný" },
]

const LEVEL_OPTIONS = [
  { value: "none", label: "Vůbec" },
  { value: "basic", label: "Základní" },
  { value: "advanced", label: "Pokročilý" },
  { value: "native", label: "Rodilý mluvčí" },
]

export function LanguagesLevel({
  value,
  onChange,
  label = "Jazykové znalosti",
  className = ""
}: LanguagesLevelProps) {
  const removeLanguage = (id: string) => {
    onChange(value.filter(lang => lang.id !== id))
  }

  const updateLanguage = (id: string, field: keyof LanguageLevel, newValue: string) => {
    onChange(value.map(lang => 
      lang.id === id ? { ...lang, [field]: newValue } : lang
    ))
  }

  // Automatically add Czech as default language if no languages are present
  useEffect(() => {
    if (value.length === 0) {
      const defaultLanguage: LanguageLevel = {
        id: `lang-${Date.now()}`,
        language: "czech",
        level: "native"
      }
      onChange([defaultLanguage])
    }
  }, []) // Empty dependency array means this runs only once on mount

  return (
    <div className={`space-y-4 ${className}`}>
      <div className="flex items-center justify-between">
        <Label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
          {label}
        </Label>
      </div>

      {value.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground border border-dashed rounded-md">
          <p>Zatím nejsou přidány žádné jazyky</p>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="mt-2">
                <Plus className="w-4 h-4 mr-2" />
                Přidat první jazyk
                <ChevronDown className="w-4 h-4 ml-2" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              {LANGUAGE_OPTIONS.map((option) => (
                <DropdownMenuItem 
                  key={option.value} 
                  onClick={() => {
                    const newLanguage: LanguageLevel = {
                      id: `lang-${Date.now()}`,
                      language: option.value,
                      level: "native"
                    }
                    onChange([newLanguage])
                  }}
                >
                  {option.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      ) : (
        <div className="border rounded-md overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-1/2">Jazyk</TableHead>
                <TableHead className="w-1/2">Úroveň</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {value.map((language) => (
                <TableRow key={language.id}>
                  <TableCell>
                    <span className="text-sm font-medium">
                      {LANGUAGE_OPTIONS.find(opt => opt.value === language.language)?.label || language.language}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      {LEVEL_OPTIONS.map((level) => (
                        <Button
                          key={level.value}
                          variant={language.level === level.value ? "default" : "outline"}
                          size="sm"
                          onClick={() => updateLanguage(language.id, "level", level.value)}
                          className="text-xs px-2 py-1 h-8"
                        >
                          {level.label}
                        </Button>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeLanguage(language.id)}
                      className="h-8 w-8 p-0 hover:bg-destructive hover:text-destructive-foreground transition-colors duration-200"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
              <TableRow>
                <TableCell colSpan={3} className="p-0">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="w-full h-12 text-muted-foreground hover:text-foreground hover:bg-muted/50"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Přidat jazyk
                        <ChevronDown className="w-4 h-4 ml-2" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      {LANGUAGE_OPTIONS.map((option) => (
                        <DropdownMenuItem 
                          key={option.value} 
                          onClick={() => {
                            const newLanguage: LanguageLevel = {
                              id: `lang-${Date.now()}`,
                              language: option.value,
                              level: "native"
                            }
                            onChange([...value, newLanguage])
                          }}
                        >
                          {option.label}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  )
} 