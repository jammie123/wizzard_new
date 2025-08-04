import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Check, Settings, ChevronDown, ChevronUp } from "lucide-react"
import { JobPortalIcon } from "@/components/icons/job-portal-icon"
import { JobBoard, AdvertProduct, getProductsByPortal } from "@/data"
import { useState } from "react"
import { Checkbox } from "@/components/ui/checkbox"

interface JobBoardDefineProps {
  jobboard: JobBoard
  isSelected: boolean
  onToggle: () => void
  currentStep?: number
}

interface AdvertConfigProps {
  jobboard: JobBoard
  isOpen: boolean
  onClose: () => void
}

function AdvertConfig({ jobboard, isOpen, onClose }: AdvertConfigProps) {
  const [selectedProduct, setSelectedProduct] = useState<string>("")
  const [presentationDuration, setPresentationDuration] = useState<string>("14dní")
  const [autoUpdate, setAutoUpdate] = useState<string>("každý 3 den")

  const products = getProductsByPortal(jobboard.name)
  const activeProducts = products.filter(product => product.status === "active")

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-background rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <JobPortalIcon 
              portal={jobboard.portal} 
              width={24} 
              height={24}
            />
            <h2 className="text-xl font-semibold">Konfigurace inzerátu - {jobboard.name}</h2>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            ✕
          </Button>
        </div>

        <div className="space-y-4">
          {/* Product Selection */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Vyberte produkt</Label>
            <Select value={selectedProduct} onValueChange={setSelectedProduct}>
              <SelectTrigger>
                <SelectValue placeholder="Vyberte produkt pro zvýraznění" />
              </SelectTrigger>
              <SelectContent>
                {activeProducts.map((product) => (
                  <SelectItem key={product.id} value={product.id}>
                    <div className="flex items-center justify-between w-full">
                      <span>{product.name}</span>
                      <Badge variant="secondary" className="ml-2">
                        {product.prize}
                      </Badge>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Configuration Options */}
          {selectedProduct && (
            <>
              <div className="space-y-2">
                <Label className="text-sm font-medium">Doba prezentace</Label>
                <Select value={presentationDuration} onValueChange={setPresentationDuration}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="14dní">14 dní</SelectItem>
                    <SelectItem value="30dní">30 dní</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium">Automatická aktualizace</Label>
                <Select value={autoUpdate} onValueChange={setAutoUpdate}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="každý 3 den">Každý 3 den</SelectItem>
                    <SelectItem value="každý 7 den">Každý 7 den</SelectItem>
                    <SelectItem value="každý 14 den">Každý 14 den</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Product Details */}
              {(() => {
                const product = activeProducts.find(p => p.id === selectedProduct)
                if (!product) return null

                return (
                  <div className="border rounded-lg p-4 bg-muted/20">
                    <h3 className="font-semibold mb-2">{product.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{product.description}</p>
                    <div className="flex items-center justify-between">
                      <Badge variant="outline">{product.prize}</Badge>
                      <Badge variant="secondary">{product.credits} kreditů</Badge>
                    </div>
                  </div>
                )
              })()}
            </>
          )}

          {/* Action Buttons */}
          <div className="flex gap-2 pt-4">
            <Button variant="outline" onClick={onClose} className="flex-1">
              Zrušit
            </Button>
            <Button className="flex-1" disabled={!selectedProduct}>
              Potvrdit konfiguraci
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

// Collapsible Advert Configuration Section
function AdvertConfigSection({ jobboard }: { jobboard: JobBoard }) {
  const [isExpanded, setIsExpanded] = useState(true) // Default to expanded in step 4
  const [presentationDuration, setPresentationDuration] = useState<string>("30dní")
  const [autoUpdate, setAutoUpdate] = useState<string>("každý 7 den")
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([])

  const handleFeatureToggle = (feature: string) => {
    setSelectedFeatures(prev => 
      prev.includes(feature) 
        ? prev.filter(f => f !== feature)
        : [...prev, feature]
    )
  }

  return (
    <div className="mt-4 border rounded-lg">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full p-4 flex items-center justify-between hover:bg-muted/50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <Settings className="w-4 h-4" />
          <span className="font-medium">Konfigurace inzerátu</span>
        </div>
        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </button>
      
      {isExpanded && (
        <div className="p-4 border-t space-y-4">
          {/* Configuration Options */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className="text-sm font-medium">Doba prezentace:</Label>
              <Select value={presentationDuration} onValueChange={setPresentationDuration}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="14dní">14 dní</SelectItem>
                  <SelectItem value="30dní">30 dní</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between">
              <Label className="text-sm font-medium">Automatická aktualizace:</Label>
              <Select value={autoUpdate} onValueChange={setAutoUpdate}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="každý 3 den">každý 3. den</SelectItem>
                  <SelectItem value="každý 7 den">každý 7. den</SelectItem>
                  <SelectItem value="každý 14 den">každý 14. den</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Additional Features */}
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <Checkbox 
                id="jobstip"
                checked={selectedFeatures.includes('jobstip')}
                onCheckedChange={() => handleFeatureToggle('jobstip')}
              />
              <div className="flex-1">
                <Label htmlFor="jobstip" className="text-sm font-medium cursor-pointer">
                  JobsTip
                </Label>
                <p className="text-xs text-muted-foreground mt-1">
                  Inzerát bude 3 dny umístěn na prvních místech v relevantních výsledcích hledání na Jobs.cz. Získáte tak až o 120 % vyšší návštěvnost inzerátu.
                </p>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium">8 990 Kč</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Checkbox 
                id="medailonek"
                checked={selectedFeatures.includes('medailonek')}
                onCheckedChange={() => handleFeatureToggle('medailonek')}
              />
              <div className="flex-1">
                <Label htmlFor="medailonek" className="text-sm font-medium cursor-pointer">
                  Medailonek na Jobs.cz
                </Label>
                <p className="text-xs text-muted-foreground mt-1">
                  Díky medailonkům můžete přímo do inzerátů přidat fotografie nebo video. Přiblížíte tak uchazečům třeba atmosféru konkrétní pobočky nebo kolegy v týmu.
                </p>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium text-green-600">Předplaceno</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export function JobBoardDefine({ 
  jobboard, 
  isSelected, 
  onToggle,
  currentStep = 1
}: JobBoardDefineProps) {
  const [showAdvertConfig, setShowAdvertConfig] = useState(false)

  return (
    <>
      <Card
        className={`cursor-pointer transition-all ${
          isSelected
            ? "ring-2 ring-primary bg-primary/5"
            : "hover:shadow-md"
        }`}
        onClick={onToggle}
      >
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <JobPortalIcon 
                portal={jobboard.portal} 
                width={24} 
                height={24}
              />
              <CardTitle className="text-lg">{jobboard.name}</CardTitle>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary">{jobboard.priceRange}</Badge>
              {isSelected && currentStep !== 4 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation()
                    setShowAdvertConfig(true)
                  }}
                  className="h-8 w-8 p-0"
                  title="Konfigurovat inzerát"
                >
                  <Settings className="w-4 h-4" />
                </Button>
              )}
            </div>
          </div>
        </CardHeader>
        
        <CardContent>

            <CardDescription>{jobboard.description}</CardDescription>
        
          {currentStep === 2 && isSelected && (
            <div className="mt-3 flex items-center text-primary text-sm font-medium">
              <Check className="w-4 h-4 mr-2" />
              Vybráno
            </div>
          )}
          
          {/* Show collapsible advert config section when selected and step is 4 */}
          {isSelected && currentStep === 4 && (
            <AdvertConfigSection jobboard={jobboard} />
          )}
        </CardContent>
      </Card>

      <AdvertConfig 
        jobboard={jobboard}
        isOpen={showAdvertConfig}
        onClose={() => setShowAdvertConfig(false)}
      />
    </>
  )
} 