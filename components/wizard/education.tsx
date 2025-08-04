import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface EducationProps {
  value?: string
  onChange: (value: string) => void
  placeholder?: string
  label?: string
}

export function Education({ 
  value, 
  onChange, 
  placeholder = "Vyberte vzdělání",
  label = "Nejvyšší dosažené vzdělání"
}: EducationProps) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger>
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="high-school">Střední škola</SelectItem>
          <SelectItem value="bachelor">Bakalářský titul</SelectItem>
          <SelectItem value="master">Magisterský titul</SelectItem>
          <SelectItem value="phd">Doktorát</SelectItem>
          <SelectItem value="not-required">Není požadováno</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
} 