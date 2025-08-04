import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"

interface BenefitsProps {
  selectedBenefits: string[]
  availableBenefits: string[]
  onBenefitToggle: (benefit: string) => void
  label?: string
  gridCols?: number
  className?: string
}

export function Benefits({
  selectedBenefits,
  availableBenefits,
  onBenefitToggle,
  label = "Benefity (Vyberte více)",
  gridCols = 2,
  className = ""
}: BenefitsProps) {
  return (
    <div className={`space-y-3 ${className}`}>
      <Label>{label}</Label>
      <div className={`grid grid-cols-${gridCols} gap-3`}>
        {availableBenefits.map((benefit) => (
          <div key={benefit} className="flex items-center space-x-2">
            <Checkbox
              id={benefit}
              checked={selectedBenefits.includes(benefit)}
              onCheckedChange={() => onBenefitToggle(benefit)}
            />
            <Label htmlFor={benefit} className="text-sm">
              {benefit}
            </Label>
          </div>
        ))}
      </div>
    </div>
  )
} 