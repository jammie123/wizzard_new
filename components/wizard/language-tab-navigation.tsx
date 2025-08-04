import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Plus, ChevronLeft, ChevronRight } from "lucide-react"
import { Language } from "@/components/wizard/language"
import { Description } from "@/components/wizard/description"
import { Education } from "@/components/wizard/education"
import { LanguagesLevel } from "@/components/wizard/languages-level"
import { TypeEmployment } from "@/components/wizard/type-employment"
import { Salary } from "@/components/wizard/salary"
import { Benefits } from "@/components/wizard/benefits"
import { LocationComponent } from "@/components/wizard/location"
import { Workspace } from "@/components/wizard/workspace"
import { ExperienceYears } from "@/components/wizard/experience-years"
import { Skills } from "@/components/wizard/skills"
import { jobboards } from "@/data"

interface LanguageFormData {
  language: string
  jobDescription: string
  education: string
  languages: { id: string; language: string; level: string }[]
  workType: string
  salaryType: string
  salaryRange: { min: string; max: string }
  benefits: string[]
  location: string
  workspace: string
  experienceYears: string
  skills: string[]
}

interface LanguageTabNavigationProps {
  selectedJobboards: string[]
  onLanguageDataChange: (language: string, data: Partial<LanguageFormData>) => void
  languageData: { [key: string]: LanguageFormData }
  onPrevStep: () => void
  onNextStep: () => void
}

const SUPPORTED_LANGUAGES = [
  { code: "cs", name: "Čeština", flag: "🇨🇿" },
  { code: "sk", name: "Slovenština", flag: "🇸🇰" },
  { code: "pl", name: "Polština", flag: "🇵🇱" },
  { code: "hu", name: "Maďarština", flag: "🇭🇺" },
  { code: "de", name: "Němčina", flag: "🇩🇪" },
  { code: "fr", name: "Francouzština", flag: "🇫🇷" },
  { code: "es", name: "Španělština", flag: "🇪🇸" },
  { code: "it", name: "Italština", flag: "🇮🇹" },
]

export function LanguageTabNavigation({ 
  selectedJobboards, 
  onLanguageDataChange, 
  languageData, 
  onPrevStep, 
  onNextStep 
}: LanguageTabNavigationProps) {
  const [activeTab, setActiveTab] = useState("cs")

  // Get unique languages from selected job boards
  const selectedJobBoards = jobboards.filter(jb => selectedJobboards.includes(jb.id))
  const availableLanguages = [...new Set(selectedJobBoards.map(jb => jb.language))]
  
  // Filter supported languages based on selected job boards
  const filteredLanguages = SUPPORTED_LANGUAGES.filter(lang => 
    availableLanguages.includes(lang.code as any)
  )

  // Get available languages that are not currently in tabs
  const availableAdditionalLanguages = SUPPORTED_LANGUAGES.filter(lang => 
    !filteredLanguages.find(fl => fl.code === lang.code)
  )

  const updateLanguageData = (language: string, field: keyof LanguageFormData, value: any) => {
    const currentData = languageData[language] || {
      language,
      jobDescription: "",
      education: "",
      languages: [],
      workType: "",
      salaryType: "",
      salaryRange: { min: "", max: "" },
      benefits: [],
      location: "",
      workspace: "",
      experienceYears: "",
      skills: []
    }

    onLanguageDataChange(language, {
      ...currentData,
      [field]: value
    })
  }

  const handleAddLanguage = (languageCode: string) => {
    // Initialize data for the new language
    updateLanguageData(languageCode, "language", languageCode)
    setActiveTab(languageCode)
  }

  if (filteredLanguages.length < 2) {
    return null // Don't show tabs if only one language is available
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-lg font-semibold mb-2">Údaje k inzerátu</h3>
        <p className="text-muted-foreground text-sm">
          Vyplňte údaje pro vybrané job boardy
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <TabsList className="grid w-full grid-cols-2">
            {filteredLanguages.map((lang) => (
              <TabsTrigger key={lang.code} value={lang.code} className="flex items-center gap-2">
                <span>{lang.flag}</span>
                <span className="hidden sm:inline">{lang.name}</span>
              </TabsTrigger>
            ))}
          </TabsList>
          
          {filteredLanguages.length === 2 && availableAdditionalLanguages.length > 0 && (
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="icon" className="ml-4">
                        <Plus className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      {availableAdditionalLanguages.map((lang) => (
                        <DropdownMenuItem 
                          key={lang.code}
                          onClick={() => handleAddLanguage(lang.code)}
                          className="flex items-center gap-2"
                        >
                          <span>{lang.flag}</span>
                          <span>{lang.name}</span>
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Přidat další jazyk</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          )}
        </div>

        {filteredLanguages.map((lang) => {
          const currentData = languageData[lang.code] || {
            language: lang.code,
            jobDescription: "",
            education: "",
            languages: [],
            workType: "",
            salaryType: "",
            salaryRange: { min: "", max: "" },
            benefits: [],
            location: "",
            workspace: "",
            experienceYears: "",
            skills: []
          }

          return (
            <TabsContent key={lang.code} value={lang.code} className="space-y-6">
              <div className="max-w-2xl mx-auto space-y-6">
                {/* Description */}
                <Description
                  value={currentData.jobDescription}
                  onChange={(value) => updateLanguageData(lang.code, "jobDescription", value)}
                  jobboardDescriptions={{}}
                  onJobboardDescriptionChange={() => {}}
                  onAddJobboardDescription={() => {}}
                  onRemoveJobboardDescription={() => {}}
                  selectedJobboards={[]}
                />

                {/* Workspace */}
                <Workspace
                  value={currentData.workspace}
                  onChange={(value) => updateLanguageData(lang.code, "workspace", value)}
                />

                {/* Location */}
                <LocationComponent
                  value={currentData.location}
                  onChange={(value) => updateLanguageData(lang.code, "location", value)}
                />

                {/* Education */}
                <Education
                  value={currentData.education}
                  onChange={(value) => updateLanguageData(lang.code, "education", value)}
                />

                {/* Languages Level */}
                <LanguagesLevel
                  value={currentData.languages}
                  onChange={(value) => updateLanguageData(lang.code, "languages", value)}
                  label="Jazykové znalosti"
                />

                {/* Type Employment */}
                <TypeEmployment
                  value={currentData.workType}
                  onChange={(value) => updateLanguageData(lang.code, "workType", value)}
                />

                {/* Salary */}
                <Salary
                  salaryType={currentData.salaryType}
                  salaryRange={currentData.salaryRange}
                  onSalaryTypeChange={(value) => updateLanguageData(lang.code, "salaryType", value)}
                  onSalaryRangeChange={(range) => updateLanguageData(lang.code, "salaryRange", range)}
                />

                {/* Benefits */}
                <Benefits
                  selectedBenefits={currentData.benefits}
                  availableBenefits={[]}
                  onBenefitToggle={(benefit) => {
                    const updatedBenefits = currentData.benefits.includes(benefit)
                      ? currentData.benefits.filter(b => b !== benefit)
                      : [...currentData.benefits, benefit]
                    updateLanguageData(lang.code, "benefits", updatedBenefits)
                  }}
                />

                {/* Profesia specific fields */}
                {selectedJobboards.includes("profesia-sk") && (
                  <>
                    <ExperienceYears
                      value={currentData.experienceYears}
                      onChange={(value) => updateLanguageData(lang.code, "experienceYears", value)}
                    />
                    <Skills
                      value={currentData.skills}
                      onChange={(value) => updateLanguageData(lang.code, "skills", value)}
                    />
                  </>
                )}
              </div>
            </TabsContent>
          )
        })}
      </Tabs>

      <div className="flex justify-center gap-3">
        <Button variant="outline" onClick={onPrevStep}>
          <ChevronLeft className="w-4 h-4 mr-2" />
          Předchozí
        </Button>
        <Button onClick={onNextStep}>
          Další krok <ChevronRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  )
} 