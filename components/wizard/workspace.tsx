import { useState } from "react"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2, Home, Users } from "lucide-react"

interface WorkspaceProps {
  value?: string
  onChange: (value: string) => void
  label?: string
  className?: string
}

const workspaceOptions = [
  {
    id: "on-site",
    title: "V místě pracoviště",
    description: "Zaměstnanec pracuje výhradně v kanceláři nebo na pobočce",
    icon: Building2,
    value: "on-site"
  },
  {
    id: "hybrid",
    title: "Hybridní pracoviště",
    description: "Zaměstnanec dojíždí jak na pobočku tak může část týdne pracovat z domova",
    icon: Users,
    value: "hybrid"
  },
  {
    id: "remote",
    title: "Remote",
    description: "Zaměstnanec pracuje primárně z domova",
    icon: Home,
    value: "remote"
  }
]

export function Workspace({
  value,
  onChange,
  label = "Typ pracoviště",
  className = ""
}: WorkspaceProps) {
  return (
    <div className={`space-y-3 ${className}`}>
      <Label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
        {label}
      </Label>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {workspaceOptions.map((option) => {
          const IconComponent = option.icon
          const isSelected = value === option.value
          
          return (
            <Card
              key={option.id}
              className={`cursor-pointer transition-all hover:shadow-md ${
                isSelected 
                  ? "ring-2 ring-primary bg-primary/5 border-primary" 
                  : "hover:border-muted-foreground/50"
              }`}
              onClick={() => onChange(option.value)}
            >
              <CardHeader className="pb-3">
                <div className="flex flex-col items-center text-center gap-3">
                  <div className={`p-2 rounded-lg ${
                    isSelected ? "bg-primary text-primary-foreground" : "bg-muted"
                  }`}>
                    <IconComponent className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-sm font-medium">{option.title}</CardTitle>
                    <CardDescription className="text-xs mt-1">
                      {option.description}
                    </CardDescription>
                  </div>

                </div>
              </CardHeader>
            </Card>
          )
        })}
      </div>
    </div>
  )
} 