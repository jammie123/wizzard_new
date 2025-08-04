import { useState } from "react"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { MapPin } from "lucide-react"
import { locations, Location } from "@/data"

interface LocationProps {
  value?: string
  onChange: (value: string) => void
  label?: string
  placeholder?: string
  className?: string
}

export function LocationComponent({
  value,
  onChange,
  label = "Místo pracoviště",
  placeholder = "Zadejte adresu nebo vyberte z návrhů...",
  className = ""
}: LocationProps) {
  const [suggestions, setSuggestions] = useState<Location[]>([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [inputValue, setInputValue] = useState(value || "")

  const handleInputChange = (inputValue: string) => {
    setInputValue(inputValue)
    onChange(inputValue)
    
    if (inputValue.length > 1) {
      const filtered = locations.filter(location =>
        location.address.toLowerCase().includes(inputValue.toLowerCase()) ||
        location.city.toLowerCase().includes(inputValue.toLowerCase()) ||
        (location.region && location.region.toLowerCase().includes(inputValue.toLowerCase()))
      )
      setSuggestions(filtered.slice(0, 5))
      setShowSuggestions(filtered.length > 0)
    } else {
      setSuggestions([])
      setShowSuggestions(false)
    }
  }

  const handleSuggestionClick = (location: Location) => {
    const fullAddress = `${location.address}, ${location.postalCode} ${location.city}, ${location.country}`
    setInputValue(fullAddress)
    onChange(fullAddress)
    setShowSuggestions(false)
  }

  const handleInputFocus = () => {
    if (inputValue.length > 1 && suggestions.length > 0) {
      setShowSuggestions(true)
    }
  }

  const handleInputBlur = () => {
    // Delay hiding suggestions to allow for clicks
    setTimeout(() => {
      setShowSuggestions(false)
    }, 200)
  }

  return (
    <div className={`space-y-2 ${className}`}>
      <Label>{label}</Label>
      <div className="relative">
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            value={inputValue}
            onChange={(e) => handleInputChange(e.target.value)}
            onFocus={handleInputFocus}
            onBlur={handleInputBlur}
            placeholder={placeholder}
            className="pl-10"
          />
        </div>
        
        {showSuggestions && suggestions.length > 0 && (
          <div className="absolute z-50 w-full mt-1 bg-background border rounded-md shadow-lg max-h-60 overflow-y-auto">
            {suggestions.map((location) => (
              <button
                key={location.id}
                onClick={() => handleSuggestionClick(location)}
                className="w-full text-left px-4 py-2 hover:bg-muted focus:bg-muted focus:outline-none transition-colors"
                type="button"
              >
                <div className="font-medium">{location.address}</div>
                <div className="text-sm text-muted-foreground">
                  {location.postalCode} {location.city}, {location.region}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
} 