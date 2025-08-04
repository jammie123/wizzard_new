import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

interface ExperienceYearsProps {
  value: string
  onChange: (value: string) => void
  label?: string
  placeholder?: string
  className?: string
}

export function ExperienceYears({
  value,
  onChange,
  label = "Požadované roky zkušeností",
  placeholder = "Např. 3-5",
  className = ""
}: ExperienceYearsProps) {
  return (
    <div className={`space-y-2 border-l-4 border-blue-500 pl-4 bg-blue-50/50 p-4 rounded-r-lg ${className}`}>
      <div className="flex items-center gap-2">
        <Label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
          {label}
        </Label>
        <Badge variant="secondary" className="text-xs">
          Specifické pro Profesia
        </Badge>
      </div>
      <Input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="max-w-xs"
      />
    </div>
  )
} 