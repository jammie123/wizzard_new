import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { languageOptions } from "@/data"

interface LanguageProps {
  value?: string
  onChange: (value: string) => void
  placeholder?: string
  label?: string
}

export function Language({ 
  value, 
  onChange, 
  placeholder = "Vyberte jazyk",
  label = "Jazyk nabídky práce"
}: LanguageProps) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <Select
        value={value || "cs"}
        onValueChange={onChange}
      >
        <SelectTrigger>
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {languageOptions.map((language) => (
            <SelectItem key={language.code} value={language.code}>
              {language.flag} {language.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
} 