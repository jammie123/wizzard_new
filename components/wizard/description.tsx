import { useState } from "react"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Plus, X, Expand, Maximize2 } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import dynamic from "next/dynamic"

// Dynamically import ReactQuill to avoid SSR issues
const ReactQuill = dynamic(() => import("@adrianhelvik/react-quill"), {
  ssr: false,
  loading: () => <div className="min-h-[120px] border border-t-0 rounded-b-md p-3 bg-muted/20 animate-pulse" />
})

import "quill/dist/quill.snow.css"

// Custom styles for Quill editor
const quillStyles = `
  .ql-toolbar.ql-snow {
    border: 0px !important;
  }
  .ql-container.ql-snow {
    border: 0px !important;
  }
  .ql-toolbar button {
    @apply text-muted-foreground hover:text-foreground hover:bg-accent transition-colors duration-200;
  }
  .ql-toolbar button.ql-active {
    @apply text-primary bg-primary/10;
  }
  .ql-toolbar .ql-stroke {
    @apply stroke-current;
  }
  .ql-toolbar .ql-fill {
    @apply fill-current;
  }
  .ql-toolbar .ql-picker {
    @apply text-muted-foreground;
  }
  .ql-toolbar .ql-picker-options {
    @apply bg-background border border-input rounded-md shadow-lg;
  }
  .ql-toolbar .ql-picker-item {
    @apply hover:bg-accent;
  }
  .ql-toolbar .ql-picker-label {
    @apply hover:text-foreground;
  }
  .ql-editor blockquote {
    @apply border-l-4 border-primary/20 bg-muted/30 pl-4 py-2 italic;
  }
  .ql-editor a {
    @apply text-primary underline hover:text-primary/80;
  }
  .ql-editor ul, .ql-editor ol {
    @apply pl-6 space-y-1;
  }
  .ql-editor h1, .ql-editor h2, .ql-editor h3 {
    @apply font-semibold text-foreground;
  }
  .ql-editor h1 {
    @apply text-2xl;
  }
  .ql-editor h2 {
    @apply text-xl;
  }
  .ql-editor h3 {
    @apply text-lg;
  }
`

interface JobBoard {
  id: string
  name: string
}

interface DescriptionProps {
  value: string
  onChange: (value: string) => void
  jobboardDescriptions: { [key: string]: string }
  onJobboardDescriptionChange: (jobboardId: string, description: string) => void
  onAddJobboardDescription: (jobboardId: string) => void
  onRemoveJobboardDescription: (jobboardId: string) => void
  selectedJobboards: JobBoard[]
  placeholder?: string
  label?: string
  className?: string
}

export function Description({
  value,
  onChange,
  jobboardDescriptions,
  onJobboardDescriptionChange,
  onAddJobboardDescription,
  onRemoveJobboardDescription,
  selectedJobboards,
  placeholder = "Popište roli, zodpovědnosti a co bude kandidát dělat...",
  label = "Popis pozice",
  className = ""
}: DescriptionProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalContent, setModalContent] = useState("")
  const [modalOnChange, setModalOnChange] = useState<(value: string) => void>(() => {})
  const [modalPlaceholder, setModalPlaceholder] = useState("")
  const [modalTitle, setModalTitle] = useState("")
  
  const availableJobboards = selectedJobboards.filter(
    (jobboard) => !jobboardDescriptions[jobboard.id]
  )

  const openModal = (content: string, onChange: (value: string) => void, placeholder: string, title: string) => {
    setModalContent(content)
    setModalOnChange(() => onChange)
    setModalPlaceholder(placeholder)
    setModalTitle(title)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
  }

  const renderEditor = (content: string, onContentChange: (value: string) => void, contentPlaceholder: string, title?: string) => (
    <div className="space-y-2">
      <div className="border border-input bg-background rounded-md overflow-hidden focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 transition-all duration-200 relative">
        <div className="absolute top-2 right-2 z-10">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => openModal(content, onContentChange, contentPlaceholder, title || "Editor")}
            className="h-8 w-8 p-0 hover:bg-accent hover:text-accent-foreground transition-colors duration-200"
            title="Rozšířit na celou obrazovku"
          >
            <Maximize2 className="w-4 h-4" />
          </Button>
        </div>
        <ReactQuill
          value={content}
          onChange={onContentChange}
          options={{
            theme: "snow",
            modules: {
              toolbar: [
                [{ 'header': [1, 2, 3, false] }],
                ['bold', 'italic', 'underline'],
                [{ 'list': 'ordered'}, { 'list': 'bullet' }],
                ['blockquote', 'link'],
                [{ 'align': [] }],
                ['clean']
              ],
            },
            formats: [
              'header',
              'bold', 'italic', 'underline',
              'list', 'bullet',
              'blockquote', 'link',
              'align'
            ],
            placeholder: contentPlaceholder
          }}
          className={`min-h-[300px] [&_.ql-toolbar]:border-0 [&_.ql-toolbar]:bg-muted/30 [&_.ql-toolbar]:px-3 [&_.ql-toolbar]:py-2 [&_.ql-container]:border-0 [&_.ql-editor]:min-h-[260px] [&_.ql-editor]:px-4 [&_.ql-editor]:py-3 [&_.ql-editor]:text-sm [&_.ql-editor]:leading-relaxed [&_.ql-editor]:focus:outline-none [&_.ql-editor]:placeholder:text-muted-foreground [&_.ql-editor]:placeholder:opacity-50`}
          style={{
            fontFamily: 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
          }}
        />
      </div>
    </div>
  )

  return (
    <div className={`space-y-4 ${className}`}>
      <style dangerouslySetInnerHTML={{ __html: quillStyles }} />
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
            {label}
          </Label>
          <div className="flex items-center gap-2">
            {availableJobboards.length > 0 && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    <Plus className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>Přidat popis pro job board</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {availableJobboards.map((jobboard) => (
                    <DropdownMenuItem 
                      key={jobboard.id} 
                      onClick={() => onAddJobboardDescription(jobboard.id)}
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      {jobboard.name}
                    </DropdownMenuItem>
                  ))}
                  {availableJobboards.length === 0 && (
                    <DropdownMenuItem disabled>Všechny job boardy přidány</DropdownMenuItem>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        </div>

        {Object.keys(jobboardDescriptions).length > 0 ? (
          <Tabs defaultValue="general" className="w-full">
            <TabsList
              className="grid w-full"
              style={{
                gridTemplateColumns: `repeat(${1 + Object.keys(jobboardDescriptions).length}, 1fr)`,
              }}
            >
              <TabsTrigger value="general">Obecné</TabsTrigger>
              {Object.keys(jobboardDescriptions).map((jobboardId) => {
                const jobboard = selectedJobboards.find((jb) => jb.id === jobboardId)
                return (
                  <TabsTrigger key={jobboardId} value={jobboardId} className="relative">
                    {jobboard?.name}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        onRemoveJobboardDescription(jobboardId)
                      }}
                      className="ml-2 h-4 w-4 p-0 hover:bg-destructive hover:text-destructive-foreground transition-colors duration-200"
                    >
                      <X className="w-3 h-3" />
                    </Button>
                  </TabsTrigger>
                )
              })}
            </TabsList>

            <TabsContent value="general" className="mt-4">
              {renderEditor(value, onChange, placeholder, "Obecný popis pozice")}
            </TabsContent>

            {Object.entries(jobboardDescriptions).map(([jobboardId, description]) => {
              const jobboard = selectedJobboards.find((jb) => jb.id === jobboardId)
              return (
                <TabsContent key={jobboardId} value={jobboardId} className="mt-4">
                  {renderEditor(
                    description,
                    (newValue) => onJobboardDescriptionChange(jobboardId, newValue),
                    `Vlastní popis pro ${jobboard?.name}...`,
                    `Popis pro ${jobboard?.name}`
                  )}
                </TabsContent>
              )
            })}
          </Tabs>
        ) : (
          renderEditor(value, onChange, placeholder, "Popis pozice")
        )}
      </div>
      
      {/* Fullscreen Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-6xl w-[95vw] h-[90vh] max-h-[90vh]">
          <DialogHeader>
            <DialogTitle>{modalTitle}</DialogTitle>
          </DialogHeader>
          <div className="flex-1 overflow-hidden">
            <div className="h-full border border-input bg-background rounded-md overflow-hidden">
              <ReactQuill
                value={modalContent}
                onChange={modalOnChange}
                options={{
                  theme: "snow",
                  modules: {
                    toolbar: [
                      [{ 'header': [1, 2, 3, false] }],
                      ['bold', 'italic', 'underline'],
                      [{ 'list': 'ordered'}, { 'list': 'bullet' }],
                      ['blockquote', 'link'],
                      [{ 'align': [] }],
                      ['clean']
                    ],
                  },
                  formats: [
                    'header',
                    'bold', 'italic', 'underline',
                    'list', 'bullet',
                    'blockquote', 'link',
                    'align'
                  ],
                  placeholder: modalPlaceholder
                }}
                className={`h-full [&_.ql-toolbar]:border-0 [&_.ql-toolbar]:bg-muted/30 [&_.ql-toolbar]:px-4 [&_.ql-toolbar]:py-3 [&_.ql-container]:border-0 [&_.ql-container]:flex-1 [&_.ql-editor]:min-h-[calc(90vh-200px)] [&_.ql-editor]:px-6 [&_.ql-editor]:py-4 [&_.ql-editor]:text-base [&_.ql-editor]:leading-relaxed [&_.ql-editor]:focus:outline-none [&_.ql-editor]:placeholder:text-muted-foreground [&_.ql-editor]:placeholder:opacity-50`}
                style={{
                  fontFamily: 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
                  height: '100%'
                }}
              />
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
} 