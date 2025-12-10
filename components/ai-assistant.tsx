"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"

interface ResumeData {
  fullName: string
  email: string
  phone: string
  location: string
  professional_summary: string
  experience: Array<{
    id: string
    company: string
    position: string
    duration: string
    description: string
  }>
  education: Array<{
    id: string
    school: string
    degree: string
    field: string
    year: string
  }>
  skills: string[]
  certifications: string[]
}

interface Props {
  resumeData: ResumeData
  setResumeData: (data: ResumeData) => void
}

export default function AIAssistant({ resumeData, setResumeData }: Props) {
  const [selectedField, setSelectedField] = useState<"summary" | "experience" | null>(null)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [suggestion, setSuggestion] = useState("")

  const getAISuggestion = async (field: string, content: string) => {
    setLoading(true)
    try {
      const response = await fetch("/api/ai-suggest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ field, content }),
      })
      const data = await response.json()
      setSuggestion(data.suggestion)
    } catch (error) {
      console.error("Error getting AI suggestion:", error)
    } finally {
      setLoading(false)
    }
  }

  const applySuggestion = () => {
    if (!suggestion) return

    if (selectedField === "summary") {
      setResumeData({
        ...resumeData,
        professional_summary: suggestion,
      })
    } else if (selectedField === "experience" && selectedId) {
      setResumeData({
        ...resumeData,
        experience: resumeData.experience.map((exp) =>
          exp.id === selectedId ? { ...exp, description: suggestion } : exp,
        ),
      })
    }
    setSuggestion("")
    setSelectedField(null)
    setSelectedId(null)
  }

  return (
    <div className="space-y-4">
      <Card className="p-4 border-border/50 bg-primary/5">
        <p className="text-sm text-foreground mb-3">
          Select any section below and let AI help improve your content with professional language and better
          descriptions.
        </p>
      </Card>

      {/* Professional Summary */}
      <Card className="p-4 border-border/50">
        <h3 className="font-semibold text-foreground mb-3">Professional Summary</h3>
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            setSelectedField("summary")
            getAISuggestion("summary", resumeData.professional_summary)
          }}
          disabled={loading || !resumeData.professional_summary}
          className="w-full"
        >
          {loading ? "Generating..." : "Get AI Suggestion"}
        </Button>
      </Card>

      {/* Experience Suggestions */}
      {resumeData.experience.length > 0 && (
        <Card className="p-4 border-border/50">
          <h3 className="font-semibold text-foreground mb-3">Work Experience</h3>
          <div className="space-y-2">
            {resumeData.experience.map((exp) => (
              <Button
                key={exp.id}
                variant="outline"
                size="sm"
                onClick={() => {
                  setSelectedField("experience")
                  setSelectedId(exp.id)
                  getAISuggestion("experience", exp.description)
                }}
                disabled={loading || !exp.description}
                className="w-full justify-start"
              >
                Improve: {exp.position || "Untitled Position"}
              </Button>
            ))}
          </div>
        </Card>
      )}

      {/* Suggestion Display */}
      {suggestion && (
        <Card className="p-4 border-border/50 border-primary/50 bg-primary/5">
          <h3 className="font-semibold text-foreground mb-3">AI Suggestion</h3>
          <Textarea value={suggestion} onChange={(e) => setSuggestion(e.target.value)} className="min-h-24 mb-3" />
          <div className="flex gap-2">
            <Button onClick={applySuggestion} className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground">
              Apply Suggestion
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setSuggestion("")
                setSelectedField(null)
                setSelectedId(null)
              }}
              className="flex-1"
            >
              Dismiss
            </Button>
          </div>
        </Card>
      )}

      <Card className="p-3 border-border/50 bg-secondary/30">
        <p className="text-xs text-muted-foreground">
          💡 Tip: Use AI suggestions to make your experience bullet points more impactful and use action verbs.
        </p>
      </Card>
    </div>
  )
}
