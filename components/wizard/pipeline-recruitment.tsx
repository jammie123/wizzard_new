import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface PipelineRecruitmentProps {
  value: string
  onChange: (value: string) => void
  id?: string
}

export function PipelineRecruitment({ 
  value, 
  onChange, 
  id = "business-process"
}: PipelineRecruitmentProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>Business Process</Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger>
          <SelectValue placeholder="Select business process" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="development">Software Development</SelectItem>
          <SelectItem value="marketing">Marketing & Sales</SelectItem>
          <SelectItem value="design">Design & Creative</SelectItem>
          <SelectItem value="finance">Finance & Accounting</SelectItem>
          <SelectItem value="hr">Human Resources</SelectItem>
          <SelectItem value="operations">Operations</SelectItem>
          <SelectItem value="customer-service">Customer Service</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
} 