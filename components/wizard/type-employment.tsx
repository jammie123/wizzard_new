import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

interface TypeEmploymentProps {
  value?: string
  onChange: (value: string) => void
  label?: string
  options?: Array<{ value: string; label: string }>
}

export function TypeEmployment({ 
  value, 
  onChange, 
  label = "Typ úvazku",
  options = [
    { value: "full-time", label: "Plný úvazek" },
    { value: "part-time", label: "Částečný úvazek" }
  ]
}: TypeEmploymentProps) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <RadioGroup value={value} onValueChange={onChange}>
        {options.map((option) => (
          <div key={option.value} className="flex items-center space-x-2">
            <RadioGroupItem value={option.value} id={option.value} />
            <Label htmlFor={option.value}>{option.label}</Label>
          </div>
        ))}
      </RadioGroup>
    </div>
  )
} 