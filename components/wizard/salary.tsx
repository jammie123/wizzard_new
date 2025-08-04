import { useState } from "react"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ChevronDown } from "lucide-react"

interface SalaryRange {
  min: string
  max: string
}

interface SalaryProps {
  salaryType?: string
  salaryRange?: SalaryRange
  onSalaryTypeChange: (value: string) => void
  onSalaryRangeChange: (range: SalaryRange) => void
  salaryTypeLabel?: string
  salaryRangeLabel?: string
  minLabel?: string
  maxLabel?: string
  placeholder?: string
  className?: string
}

const salaryTypeOptions = [
  { value: "gross-monthly", label: "Hrubá měsíční mzda" },
  { value: "net-monthly", label: "Čistá měsíční mzda" },
  { value: "gross-yearly", label: "Hrubá roční mzda" },
  { value: "net-yearly", label: "Čistá roční mzda" },
  { value: "hourly", label: "Hodinová mzda" },
  { value: "project", label: "Za projekt" }
]

export function Salary({
  salaryType,
  salaryRange = { min: "", max: "" },
  onSalaryTypeChange,
  onSalaryRangeChange,
  salaryTypeLabel = "Mzda",
  salaryRangeLabel = "Rozsah mzdy",
  minLabel = "Min",
  maxLabel = "Max",
  placeholder = "0",
  className = ""
}: SalaryProps) {
  const [selectedSalaryType, setSelectedSalaryType] = useState(salaryType || "gross-monthly")

  const handleSalaryTypeChange = (value: string) => {
    setSelectedSalaryType(value)
    onSalaryTypeChange(value)
  }

  const getSalaryTypeLabel = (value: string) => {
    return salaryTypeOptions.find(option => option.value === value)?.label || "Hrubá měsíční mzda"
  }

  return (
    <div className={`space-y-4 ${className}`}>
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
            {salaryTypeLabel}
          </Label>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="link" className="h-auto p-0 text-sm text-muted-foreground hover:text-foreground">
                {getSalaryTypeLabel(selectedSalaryType)}
                <ChevronDown className="ml-1 h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {salaryTypeOptions.map((option) => (
                <DropdownMenuItem
                  key={option.value}
                  onClick={() => handleSalaryTypeChange(option.value)}
                  className={selectedSalaryType === option.value ? "bg-primary/10" : ""}
                >
                  {option.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div className="space-y-2">

        <div className="flex gap-3">
          <div className="flex-1">
            <Input
              type="number"
              placeholder={placeholder}
              value={salaryRange.min}
              onChange={(e) => onSalaryRangeChange({ ...salaryRange, min: e.target.value })}
            />
          </div>
          <div className="flex-1">
            <Input
              type="number"
              placeholder={placeholder}
              value={salaryRange.max}
              onChange={(e) => onSalaryRangeChange({ ...salaryRange, max: e.target.value })}
            />
          </div>
          <div className="w-20">
            <Select defaultValue="czk">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="czk">CZK</SelectItem>
                <SelectItem value="eur">EUR</SelectItem>
                <SelectItem value="usd">USD</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
    </div>
  )
} 