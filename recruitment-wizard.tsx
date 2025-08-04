"use client"

import { useState } from "react"
import { Check, ChevronLeft, ChevronRight, Plus, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Textarea } from "@/components/ui/textarea"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { InternalName } from "@/components/wizard/internal-name"
import { PipelineRecruitment } from "@/components/wizard/pipeline-recruitment"
import { JobBoardDefine } from "@/components/wizard/job-board-define"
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
import { LanguageTabNavigation } from "@/components/wizard/language-tab-navigation"
import { jobboards, extraServices, benefits, languageOptions } from "@/data"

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

interface WizardData {
  name: string
  businessProcess: string
  selectedCountry?: string
  selectedLanguage?: string
  selectedJobboards: string[]
  jobboardLanguages: { [key: string]: string[] }
  jobDescription: string
  jobboardDescriptions: { [key: string]: string }
  applicantRequirements: string
  jobboardRequirements: { [key: string]: string }
  jobsCzFooter: string
  education: string
  languages: { id: string; language: string; level: string }[]
  benefits: string[]
  salaryType: string
  salaryRange: { min: string; max: string }
  workType: string
  workspace: string
  extraServices: string[]
  invoiceEmail: string
  location: string
  experienceYears: string
  skills: string[]
  // Language-specific data
  languageData: { [key: string]: {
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
  } }
}

export default function RecruitmentWizard() {
  const [currentStep, setCurrentStep] = useState(1)
  const [wizardData, setWizardData] = useState<WizardData>({
    name: "",
    businessProcess: "",
    selectedCountry: "",
    selectedLanguage: "cs", // Set Czech as default
    selectedJobboards: [],
    jobboardLanguages: {},
    jobDescription: "",
    jobboardDescriptions: {},
    applicantRequirements: "",
    jobboardRequirements: {},
    jobsCzFooter: "",
    education: "",
    languages: [],
    benefits: [],
    salaryType: "",
    salaryRange: { min: "", max: "" },
    workType: "",
    workspace: "",
    extraServices: [],
    invoiceEmail: "",
    location: "",
    experienceYears: "",
    skills: [],
    // Language-specific data
    languageData: {},
  })

  const updateWizardData = (field: keyof WizardData, value: any) => {
    setWizardData((prev) => ({ ...prev, [field]: value }))
  }

  const nextStep = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleJobboardToggle = (jobboardId: string) => {
    const updatedJobboards = wizardData.selectedJobboards.includes(jobboardId)
      ? wizardData.selectedJobboards.filter((id) => id !== jobboardId)
      : [...wizardData.selectedJobboards, jobboardId]

    // If adding a jobboard, set Czech as default language
    if (!wizardData.selectedJobboards.includes(jobboardId)) {
      updateWizardData("jobboardLanguages", {
        ...wizardData.jobboardLanguages,
        [jobboardId]: ["cs"],
      })
    } else {
      // If removing a jobboard, remove its language selection
      const updatedLanguages = { ...wizardData.jobboardLanguages }
      delete updatedLanguages[jobboardId]
      updateWizardData("jobboardLanguages", updatedLanguages)
    }

    updateWizardData("selectedJobboards", updatedJobboards)
  }

  const handleBenefitToggle = (benefit: string) => {
    const updatedBenefits = wizardData.benefits.includes(benefit)
      ? wizardData.benefits.filter((b) => b !== benefit)
      : [...wizardData.benefits, benefit]
    updateWizardData("benefits", updatedBenefits)
  }

  const handleExtraServiceToggle = (serviceId: string) => {
    const updatedServices = wizardData.extraServices.includes(serviceId)
      ? wizardData.extraServices.filter((id) => id !== serviceId)
      : [...wizardData.extraServices, serviceId]
    updateWizardData("extraServices", updatedServices)
  }

  const addJobboardDescription = (jobboardId: string) => {
    updateWizardData("jobboardDescriptions", {
      ...wizardData.jobboardDescriptions,
      [jobboardId]: "",
    })
  }

  const removeJobboardDescription = (jobboardId: string) => {
    const updatedDescriptions = { ...wizardData.jobboardDescriptions }
    delete updatedDescriptions[jobboardId]
    updateWizardData("jobboardDescriptions", updatedDescriptions)
  }

  const updateJobboardDescription = (jobboardId: string, description: string) => {
    updateWizardData("jobboardDescriptions", {
      ...wizardData.jobboardDescriptions,
      [jobboardId]: description,
    })
  }

  const addJobboardRequirement = (jobboardId: string) => {
    updateWizardData("jobboardRequirements", {
      ...wizardData.jobboardRequirements,
      [jobboardId]: "",
    })
  }

  const removeJobboardRequirement = (jobboardId: string) => {
    const updatedRequirements = { ...wizardData.jobboardRequirements }
    delete updatedRequirements[jobboardId]
    updateWizardData("jobboardRequirements", updatedRequirements)
  }

  const updateJobboardRequirement = (jobboardId: string, requirement: string) => {
    updateWizardData("jobboardRequirements", {
      ...wizardData.jobboardRequirements,
      [jobboardId]: requirement,
    })
  }

  const handleLanguageDataChange = (language: string, data: any) => {
    updateWizardData("languageData", {
      ...wizardData.languageData,
      [language]: data
    })
  }

  const handleJobboardLanguageToggle = (jobboardId: string, language: string) => {
    const currentLanguages = wizardData.jobboardLanguages[jobboardId] || []
    const updatedLanguages = currentLanguages.includes(language)
      ? currentLanguages.filter((lang) => lang !== language)
      : [...currentLanguages, language]

    updateWizardData("jobboardLanguages", {
      ...wizardData.jobboardLanguages,
      [jobboardId]: updatedLanguages,
    })
  }

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center mb-8">
      {[1, 2, 3, 4, 5].map((step) => (
        <div key={step} className="flex items-center">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              step <= currentStep ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
            }`}
          >
            {step < currentStep ? <Check className="w-4 h-4" /> : step}
          </div>
          {step < 5 && <div className={`w-12 h-0.5 mx-2 ${step < currentStep ? "bg-primary" : "bg-muted"}`} />}
        </div>
      ))}
    </div>
  )

  const renderStep1 = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold">Základní informace o náboru</h2>
        <p className="text-muted-foreground mt-2">Začněme základními informacemi</p>
      </div>

      <div className="space-y-4 max-w-md mx-auto">
        <InternalName
            value={wizardData.name}
          onChange={(value) => updateWizardData("name", value)}
          />

        <PipelineRecruitment
            value={wizardData.businessProcess}
          onChange={(value) => updateWizardData("businessProcess", value)}
        />

        <div className="flex gap-3 pt-4">
          <Button variant="outline" className="flex-1 bg-transparent">
            Uložit
          </Button>
          <Button onClick={nextStep} className="flex-1" variant="primary-blue">
            Další krok <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  )

  const renderStep2 = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold">Vyberte místa vystavení</h2>
        <p className="text-muted-foreground mt-2">Vyberte, kde chcete zveřejnit vaši nabídku práce</p>
      </div>

      <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
        {jobboards.map((jobboard) => (
          <JobBoardDefine
            key={jobboard.id}
            jobboard={jobboard}
            isSelected={wizardData.selectedJobboards.includes(jobboard.id)}
            onToggle={() => handleJobboardToggle(jobboard.id)}
            currentStep={currentStep}
          />
        ))}
      </div>

      <div className="flex justify-center gap-3">
        <Button variant="outline" onClick={prevStep}>
          <ChevronLeft className="w-4 h-4 mr-2" />
          Předchozí
        </Button>
        <Button onClick={nextStep} disabled={wizardData.selectedJobboards.length === 0} variant="default">
          Další krok <ChevronRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  )

  const renderStep3 = () => {
    const isProfesiaSelected = wizardData.selectedJobboards.includes("profesia-sk")
    const isJobsCzSelected = wizardData.selectedJobboards.includes("jobs-cz")

    if (isProfesiaSelected && isJobsCzSelected) {
      return (
        <LanguageTabNavigation
          selectedJobboards={wizardData.selectedJobboards}
          onLanguageDataChange={handleLanguageDataChange}
          languageData={wizardData.languageData}
          onPrevStep={prevStep}
          onNextStep={nextStep}
        />
      )
    }

    return (
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold">Požadavky na Inzerát</h2>
          <p className="text-muted-foreground mt-2">Vyplňte políčka nutné pro inzerování pro vybrané pracovní portály z předchozího kroku</p>
        </div>

        <div className="max-w-2xl mx-auto space-y-6">
          <div className="max-w-2xl mx-auto mb-6">
            <Language
              value={wizardData.selectedLanguage}
              onChange={(value) => updateWizardData("selectedLanguage", value)}
            />
          </div>
          <div className="space-y-4">
            <Description
                value={wizardData.jobDescription}
              onChange={(value) => updateWizardData("jobDescription", value)}
              jobboardDescriptions={wizardData.jobboardDescriptions}
              onJobboardDescriptionChange={updateJobboardDescription}
              onAddJobboardDescription={addJobboardDescription}
              onRemoveJobboardDescription={removeJobboardDescription}
              selectedJobboards={jobboards.filter(jb => wizardData.selectedJobboards.includes(jb.id))}
              />
            </div>
          <Workspace
            value={wizardData.workspace}
            onChange={(value) => updateWizardData("workspace", value)}
          />


          <LocationComponent
            value={wizardData.location}
            onChange={(value) => updateWizardData("location", value)}
                    />





          

          <div className="max-w-2xl mx-auto space-y-6">
            <Education
              value={wizardData.education}
              onChange={(value) => updateWizardData("education", value)}
                />

            <LanguagesLevel
              value={wizardData.languages}
              onChange={(value) => updateWizardData("languages", value)}
              label="Jazykové znalosti"
            />

            <TypeEmployment
              value={wizardData.workType}
              onChange={(value) => updateWizardData("workType", value)}
            />
          </div>

          <div className="space-y-2">
            <Salary
              salaryType={wizardData.salaryType}
              salaryRange={wizardData.salaryRange}
              onSalaryTypeChange={(value) => updateWizardData("salaryType", value)}
              onSalaryRangeChange={(range) => updateWizardData("salaryRange", range)}
              />
          </div>

          <div className="space-y-3">

            <Benefits
              selectedBenefits={wizardData.benefits}
              availableBenefits={benefits}
              onBenefitToggle={handleBenefitToggle}
                  />
          </div>

          {/* Jobs.cz specific field */}
          {wizardData.selectedJobboards.includes("jobs-cz") && (
            <div className="space-y-2 border-l-4 border-blue-500 pl-4 bg-blue-50/50 p-4 rounded-r-lg">
              <div className="flex items-center gap-2">
                <Label>Patička</Label>
                <Badge variant="secondary" className="text-xs">
                  Specifické pro Jobs.cz
                </Badge>
              </div>
              <Select value={wizardData.jobsCzFooter} onValueChange={(value) => updateWizardData("jobsCzFooter", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Vyberte možnost patičky" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="company-info">Informace o společnosti</SelectItem>
                  <SelectItem value="contact-details">Kontaktní údaje</SelectItem>
                  <SelectItem value="application-process">Proces přihlášení</SelectItem>
                  <SelectItem value="benefits-summary">Shrnutí benefitů</SelectItem>
                  <SelectItem value="custom">Vlastní patička</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          {/* Profesia specific field */}
          {wizardData.selectedJobboards.includes("profesia-sk") && (
            <ExperienceYears
              value={wizardData.experienceYears}
              onChange={(value) => updateWizardData("experienceYears", value)}
            />
          )}

          {/* Profesia specific skills field */}
          {wizardData.selectedJobboards.includes("profesia-sk") && (
            <Skills
              value={wizardData.skills}
              onChange={(value) => updateWizardData("skills", value)}
            />
          )}

          <div className="flex justify-center gap-3">
            <Button variant="outline" onClick={prevStep}>
              <ChevronLeft className="w-4 h-4 mr-2" />
              Předchozí
            </Button>
            <Button onClick={nextStep} variant="default">
              Další krok <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    )
  }

  const renderStep4 = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold">Nastavení inzerce</h2>
        <p className="text-muted-foreground mt-2">Zde je konfigurace pro jednotlivé job boardy, délku vystavení inzerátu a další nastavení</p>
      </div>

      <div className="max-w-4xl mx-auto space-y-6">
        {/* All Jobboards with Advert Configuration for Selected Ones */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Job boardy a konfigurace</h3>
          <div className="flex flex-col gap-4">
            {jobboards.map((jobboard) => {
              const isSelected = wizardData.selectedJobboards.includes(jobboard.id)
              const selectedLanguages = wizardData.jobboardLanguages[jobboard.id] || []

              return (
                <div key={jobboard.id} className="space-y-4">
                  <JobBoardDefine
                    jobboard={jobboard}
                    isSelected={isSelected}
                    onToggle={() => handleJobboardToggle(jobboard.id)}
                    currentStep={currentStep}
                  />
                  

                  </div>
              )
            })}
          </div>
        </div>



        <div className="max-w-md mx-auto">
          <div className="space-y-2">
            <Label htmlFor="invoice-email">Email pro fakturaci</Label>
            <Input
              id="invoice-email"
              type="email"
              placeholder="fakturace@spolecnost.cz"
              value={wizardData.invoiceEmail}
              onChange={(e) => updateWizardData("invoiceEmail", e.target.value)}
            />
          </div>
        </div>

        <div className="flex justify-center gap-3">
          <Button variant="outline" onClick={prevStep}>
            <ChevronLeft className="w-4 h-4 mr-2" />
            Předchozí
          </Button>
          <Button size="lg" className="px-8" onClick={nextStep}>
            Pokračovat na náhled
          </Button>
        </div>
      </div>
    </div>
  )

  const renderStep5 = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold">Náhled</h2>
        <p className="text-muted-foreground mt-2">Podívejte se na náhled vaší nabídky práce</p>
      </div>

      <div className="max-w-4xl mx-auto space-y-6">
        {/* Job Posting Preview */}
        <article className="bg-white p-8 rounded-lg shadow-lg max-w-3xl mx-auto">
          {/* Position Name as H1 */}
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            {wizardData.name || "Název pozice"}
          </h1>

          {/* Description as paragraph */}
          <div className="prose prose-lg max-w-none mb-8">
            <p className="text-gray-700 leading-relaxed">
              {wizardData.jobDescription || "Popis pozice bude zobrazen zde..."}
            </p>
          </div>

          {/* All Form Data as ul, li */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Všechny údaje</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              {/* Step 1 Data */}
              {wizardData.name && (
                <li>
                  <strong>Název pozice:</strong> {wizardData.name}
                </li>
              )}
              {wizardData.businessProcess && (
                <li>
                  <strong>Business Process:</strong> {wizardData.businessProcess}
                </li>
              )}

              {/* Step 2 Data */}
              {wizardData.selectedJobboards.length > 0 && (
                <li>
                  <strong>Vybrané job boardy:</strong> {wizardData.selectedJobboards.map(jobboardId => {
                    const jobboard = jobboards.find(jb => jb.id === jobboardId)
                    return jobboard ? jobboard.name : jobboardId
                  }).join(", ")}
                </li>
              )}

              {/* Step 3 Data - Regular Form */}
              {wizardData.selectedLanguage && (
                <li>
                  <strong>Vybraný jazyk:</strong> {languageOptions.find(lang => lang.code === wizardData.selectedLanguage)?.name}
                </li>
              )}
              {wizardData.workspace && (
                <li>
                  <strong>Pracovní místo:</strong> {wizardData.workspace}
                </li>
              )}
              {wizardData.location && (
                <li>
                  <strong>Lokace:</strong> {wizardData.location}
                </li>
              )}
              {wizardData.education && (
                <li>
                  <strong>Vzdělání:</strong> {wizardData.education}
                </li>
              )}
              {wizardData.languages.length > 0 && (
                <li>
                  <strong>Jazykové znalosti:</strong> {wizardData.languages.map(lang => 
                    `${lang.language} (${lang.level})`
                  ).join(", ")}
                </li>
              )}
              {wizardData.workType && (
                <li>
                  <strong>Typ práce:</strong> {wizardData.workType}
                </li>
              )}
              {wizardData.salaryType && (
                <li>
                  <strong>Mzda:</strong> {wizardData.salaryType === "fixed" 
                    ? `${wizardData.salaryRange.min} - ${wizardData.salaryRange.max} Kč` 
                    : wizardData.salaryType
                  }
                </li>
              )}
              {wizardData.benefits.length > 0 && (
                <li>
                  <strong>Benefity:</strong> {wizardData.benefits.join(", ")}
                </li>
              )}
              {wizardData.jobsCzFooter && (
                <li>
                  <strong>Patička Jobs.cz:</strong> {wizardData.jobsCzFooter}
                </li>
              )}
              {wizardData.experienceYears && (
                <li>
                  <strong>Zkušenosti:</strong> {wizardData.experienceYears}
                </li>
              )}
              {wizardData.skills.length > 0 && (
                <li>
                  <strong>Zkušenosti (Profesia):</strong> {wizardData.skills.join(", ")}
                </li>
              )}

              {/* Step 4 Data */}
              {wizardData.extraServices.length > 0 && (
                <li>
                  <strong>Dodatečné služby:</strong> {wizardData.extraServices.map(serviceId => {
                    const service = extraServices.find(s => s.id === serviceId)
                    return service ? `${service.name} (${service.price})` : serviceId
                  }).join(", ")}
                </li>
              )}
              {wizardData.invoiceEmail && (
                <li>
                  <strong>Email pro fakturaci:</strong> {wizardData.invoiceEmail}
                </li>
              )}

              {/* Job Board Specific Data */}
              {Object.keys(wizardData.jobboardLanguages).length > 0 && (
                <li>
                  <strong>Jazyky pro job boardy:</strong> {Object.entries(wizardData.jobboardLanguages).map(([jobboardId, languages]) => {
                    const jobboard = jobboards.find(jb => jb.id === jobboardId)
                    const languageNames = languages.map(lang => 
                      languageOptions.find(l => l.code === lang)?.name
                    ).filter(Boolean).join(", ")
                    return jobboard ? `${jobboard.name}: ${languageNames}` : ""
                  }).filter(Boolean).join("; ")}
                </li>
              )}
              {Object.keys(wizardData.jobboardDescriptions).length > 0 && (
                <li>
                  <strong>Popisy pro job boardy:</strong> {Object.entries(wizardData.jobboardDescriptions).map(([jobboardId, description]) => {
                    const jobboard = jobboards.find(jb => jb.id === jobboardId)
                    return jobboard ? `${jobboard.name}: ${description}` : ""
                  }).filter(Boolean).join("; ")}
                </li>
              )}
              {Object.keys(wizardData.jobboardRequirements).length > 0 && (
                <li>
                  <strong>Požadavky pro job boardy:</strong> {Object.entries(wizardData.jobboardRequirements).map(([jobboardId, requirements]) => {
                    const jobboard = jobboards.find(jb => jb.id === jobboardId)
                    return jobboard ? `${jobboard.name}: ${requirements}` : ""
                  }).filter(Boolean).join("; ")}
                </li>
              )}
            </ul>
          </div>

          {/* Language-Specific Data */}
          {Object.keys(wizardData.languageData).length > 0 && (
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Jazykové verze</h2>
              {Object.entries(wizardData.languageData).map(([languageCode, data]) => {
                const language = languageOptions.find(lang => lang.code === languageCode)
                return (
                  <div key={languageCode} className="mb-6 p-4 border rounded-lg">
                    <h3 className="font-semibold text-lg mb-3">
                      {language?.flag} {language?.name}
                    </h3>
                    <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
                      {data.jobDescription && (
                        <li><strong>Popis:</strong> {data.jobDescription}</li>
                      )}
                      {data.workspace && (
                        <li><strong>Pracovní místo:</strong> {data.workspace}</li>
                      )}
                      {data.location && (
                        <li><strong>Lokace:</strong> {data.location}</li>
                      )}
                      {data.education && (
                        <li><strong>Vzdělání:</strong> {data.education}</li>
                      )}
                      {data.languages.length > 0 && (
                        <li><strong>Jazykové znalosti:</strong> {data.languages.map(lang => 
                          `${lang.language} (${lang.level})`
                        ).join(", ")}</li>
                      )}
                      {data.workType && (
                        <li><strong>Typ práce:</strong> {data.workType}</li>
                      )}
                      {data.salaryType && (
                        <li><strong>Mzda:</strong> {data.salaryType === "fixed" 
                          ? `${data.salaryRange.min} - ${data.salaryRange.max} Kč` 
                          : data.salaryType
                        }</li>
                      )}
                      {data.benefits.length > 0 && (
                        <li><strong>Benefity:</strong> {data.benefits.join(", ")}</li>
                      )}
                      {data.experienceYears && (
                        <li><strong>Zkušenosti:</strong> {data.experienceYears}</li>
                      )}
                      {data.skills.length > 0 && (
                        <li><strong>Zkušenosti (Profesia):</strong> {data.skills.join(", ")}</li>
                      )}
                    </ul>
                  </div>
                )
              })}
            </div>
          )}
        </article>

        <div className="flex justify-center gap-3">
          <Button variant="outline" onClick={prevStep}>
            <ChevronLeft className="w-4 h-4 mr-2" />
            Předchozí
          </Button>
          <Button size="lg" className="px-8">
            Zveřejnit nabídku
          </Button>
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-6xl mx-auto py-8">
        {renderStepIndicator()}

        <div className="mb-8">
          {currentStep === 1 && renderStep1()}
          {currentStep === 2 && renderStep2()}
          {currentStep === 3 && renderStep3()}
          {currentStep === 4 && renderStep4()}
          {currentStep === 5 && renderStep5()}
        </div>
      </div>
    </div>
  )
}
