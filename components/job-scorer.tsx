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
}

interface ScoreResult {
  score: number
  feedback: string[]
  missingSkills: string[]
  recommendations: string[]
}

export default function JobScorer({ resumeData }: Props) {
  const [jobDescription, setJobDescription] = useState("")
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<ScoreResult | null>(null)

  const calculateScore = async () => {
    if (!jobDescription.trim()) return

    setLoading(true)
    try {
      const response = await fetch("/api/score-resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resume: {
            summary: resumeData.professional_summary,
            experience: resumeData.experience.map((e) => `${e.position} at ${e.company}: ${e.description}`).join("\n"),
            skills: resumeData.skills,
            education: resumeData.education.map((e) => `${e.degree} in ${e.field}`).join("\n"),
          },
          jobDescription,
        }),
      })
      const data = await response.json()
      setResult(data)
    } catch (error) {
      console.error("Error scoring resume:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      <Card className="p-4 border-border/50">
        <h3 className="font-semibold text-foreground mb-3">Paste Job Description</h3>
        <Textarea
          placeholder="Copy and paste the job description here to get a compatibility score with your resume..."
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          className="min-h-32 mb-3"
        />
        <Button
          onClick={calculateScore}
          disabled={loading || !jobDescription.trim()}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          {loading ? "Analyzing..." : "Calculate Score"}
        </Button>
      </Card>

      {result && (
        <>
          <Card className="p-4 border-border/50 bg-primary/5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-foreground">Match Score</h3>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary">{result.score}%</div>
                <p className="text-xs text-muted-foreground">compatibility</p>
              </div>
            </div>
            <div className="w-full bg-border rounded-full h-2 mb-4">
              <div className="bg-primary h-2 rounded-full transition-all" style={{ width: `${result.score}%` }} />
            </div>
            <p className="text-sm text-muted-foreground">{result.feedback[0]}</p>
          </Card>

          {result.missingSkills.length > 0 && (
            <Card className="p-4 border-border/50">
              <h4 className="font-semibold text-foreground mb-3">Missing Skills</h4>
              <div className="flex flex-wrap gap-2">
                {result.missingSkills.slice(0, 5).map((skill, i) => (
                  <span key={i} className="bg-destructive/10 text-destructive text-xs px-2 py-1 rounded">
                    {skill}
                  </span>
                ))}
              </div>
            </Card>
          )}

          {result.recommendations.length > 0 && (
            <Card className="p-4 border-border/50">
              <h4 className="font-semibold text-foreground mb-3">Recommendations</h4>
              <ul className="space-y-2">
                {result.recommendations.slice(0, 3).map((rec, i) => (
                  <li key={i} className="text-sm text-foreground flex gap-2">
                    <span className="text-primary font-bold">•</span>
                    {rec}
                  </li>
                ))}
              </ul>
            </Card>
          )}
        </>
      )}
    </div>
  )
}
