import { useState } from "react"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { X, Plus } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { ScrollArea } from "@/components/ui/scroll-area"
import { getAllSkills } from "@/data"

interface SkillsProps {
  value: string[]
  onChange: (value: string[]) => void
  label?: string
  placeholder?: string
  className?: string
}

export function Skills({
  value,
  onChange,
  label = "Zkušenosti",
  placeholder = "Vyberte nebo vytvořte zkušenosti",
  className = ""
}: SkillsProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  const allSkills = getAllSkills()
  const filteredSkills = allSkills.filter(skill => 
    skill.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleAddSkill = (skill: string) => {
    if (skill.trim() && !value.includes(skill.trim())) {
      onChange([...value, skill.trim()])
    }
  }

  const handleRemoveSkill = (skillToRemove: string) => {
    onChange(value.filter(skill => skill !== skillToRemove))
  }

  const handleCreateSkill = () => {
    if (searchQuery.trim() && !value.includes(searchQuery.trim())) {
      handleAddSkill(searchQuery.trim())
      setSearchQuery("")
    }
  }

  const isSkillNotFound = searchQuery.trim() && filteredSkills.length === 0 && !allSkills.some(skill => 
    skill.toLowerCase() === searchQuery.toLowerCase()
  )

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

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger asChild>
          <Button
            variant="outline"
            className="w-full justify-start text-left font-normal h-auto min-h-[40px] p-2"
          >
            {value.length > 0 ? (
              <div className="flex flex-wrap gap-1">
                {value.map((skill) => (
                  <Badge key={skill} variant="secondary" className="text-xs">
                    {skill}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleRemoveSkill(skill)
                      }}
                      className="ml-1 h-3 w-3 p-0 hover:bg-destructive hover:text-destructive-foreground"
                    >
                      <X className="w-2 h-2" />
                    </Button>
                  </Badge>
                ))}
              </div>
            ) : (
              <span className="text-muted-foreground">{placeholder}</span>
            )}
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Vyberte nebo vytvořte zkušenosti</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            {/* Search and select skills */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">Hledat zkušenosti</Label>
              <Command className="border rounded-md">
                <CommandInput 
                  placeholder="Zadejte název zkušenosti..." 
                  value={searchQuery}
                  onValueChange={setSearchQuery}
                  className="border-0 focus:ring-0"
                />
                <CommandList>
                  <ScrollArea className="h-64">
                    {isSkillNotFound ? (
                      <div className="p-4 text-center space-y-3">
                        <p className="text-sm text-muted-foreground">
                          Zkušenost pravděpodobně neexistuje
                        </p>
                        <Button
                          size="sm"
                          onClick={handleCreateSkill}
                          disabled={!searchQuery.trim() || value.includes(searchQuery.trim())}
                          className="w-full"
                        >
                          <Plus className="w-4 h-4 mr-2" />
                          Přidat
                        </Button>
                      </div>
                    ) : (
                      <>
                        <CommandEmpty>Žádné zkušenosti nenalezeny.</CommandEmpty>
                        <CommandGroup>
                          {filteredSkills.map((skill) => (
                            <CommandItem
                              key={skill}
                              onSelect={() => handleAddSkill(skill)}
                              className="flex items-center justify-between cursor-pointer"
                            >
                              <span>{skill}</span>
                              {value.includes(skill) && (
                                <Badge variant="secondary" className="text-xs">
                                  Přidáno
                                </Badge>
                              )}
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </>
                    )}
                  </ScrollArea>
                </CommandList>
              </Command>
            </div>

            {/* Selected skills */}
            {value.length > 0 && (
              <div className="space-y-2">
                <Label className="text-sm font-medium">Vybrané zkušenosti</Label>
                <div className="flex flex-wrap gap-1 p-2 border rounded-md min-h-[40px]">
                  {value.map((skill) => (
                    <Badge key={skill} variant="secondary" className="text-xs">
                      {skill}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveSkill(skill)}
                        className="ml-1 h-3 w-3 p-0 hover:bg-destructive hover:text-destructive-foreground"
                      >
                        <X className="w-2 h-2" />
                      </Button>
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
} 