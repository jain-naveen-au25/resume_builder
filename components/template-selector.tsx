"use client"

import { Card } from "@/components/ui/card"

interface Props {
  selectedTemplate: string
  setSelectedTemplate: (template: string) => void
}

const templates = [
  { id: "modern", name: "Modern", description: "Clean and contemporary" },
  { id: "classic", name: "Classic", description: "Traditional and professional" },
  { id: "minimal", name: "Minimal", description: "Simple and focused" },
  { id: "creative", name: "Creative", description: "Bold and eye-catching" },
  { id: "executive", name: "Executive", description: "Corporate and formal" },
  { id: "academic", name: "Academic", description: "Research-focused" },
  { id: "technical", name: "Technical", description: "Developer-friendly" },
  { id: "hybrid", name: "Hybrid", description: "Balanced layout" },
  { id: "ats", name: "ATS-Optimized", description: "Recruiter-friendly" },
  { id: "visual", name: "Visual", description: "Graphics included" },
  { id: "compact", name: "Compact", description: "Space-efficient" },
  { id: "elegant", name: "Elegant", description: "Sophisticated design" },
]

export default function TemplateSelector({ selectedTemplate, setSelectedTemplate }: Props) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {templates.map((template) => (
        <Card
          key={template.id}
          className={`p-3 cursor-pointer transition border-2 ${
            selectedTemplate === template.id
              ? "border-primary bg-primary/5"
              : "border-border/50 hover:border-primary/50"
          }`}
          onClick={() => setSelectedTemplate(template.id)}
        >
          <p className="font-medium text-sm text-foreground">{template.name}</p>
          <p className="text-xs text-muted-foreground">{template.description}</p>
        </Card>
      ))}
    </div>
  )
}
