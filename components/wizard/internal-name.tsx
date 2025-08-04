import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface InternalNameProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  id?: string
}

export function InternalName({ 
  value, 
  onChange, 
  placeholder = "e.g. Senior Frontend Developer",
  id = "name"
}: InternalNameProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>Job Position Name</Label>
      <Input
        id={id}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
} 