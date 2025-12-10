"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import ResumeInputForm from "./resume-input-form"
import ResumePreview from "./resume-preview"
import TemplateSelector from "./template-selector"
import AIAssistant from "./ai-assistant"
import JobScorer from "./job-scorer"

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

export default function ResumeBuilder() {
  const [resumeData, setResumeData] = useState<ResumeData>({
    fullName: "",
    email: "",
    phone: "",
    location: "",
    professional_summary: "",
    experience: [],
    education: [],
    skills: [],
    certifications: [],
  })

  const [selectedTemplate, setSelectedTemplate] = useState("modern")
  const [activeTab, setActiveTab] = useState("input")

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border sticky top-0 z-40 bg-background/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-foreground">Resume Builder</h1>
          <Button variant="outline" onClick={() => (window.location.href = "/")}>
            Back Home
          </Button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left: Input & Controls */}
          <div className="space-y-6">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="input">Input</TabsTrigger>
                <TabsTrigger value="ai">AI Help</TabsTrigger>
                <TabsTrigger value="score">Score</TabsTrigger>
              </TabsList>

              <TabsContent value="input" className="space-y-4 mt-6">
                <ResumeInputForm resumeData={resumeData} setResumeData={setResumeData} />
              </TabsContent>

              <TabsContent value="ai" className="space-y-4 mt-6">
                <AIAssistant resumeData={resumeData} setResumeData={setResumeData} />
              </TabsContent>

              <TabsContent value="score" className="space-y-4 mt-6">
                <JobScorer resumeData={resumeData} />
              </TabsContent>
            </Tabs>

            <div className="border-t border-border pt-6">
              <h3 className="font-semibold text-foreground mb-4">Choose Template</h3>
              <TemplateSelector selectedTemplate={selectedTemplate} setSelectedTemplate={setSelectedTemplate} />
            </div>
          </div>

          {/* Right: Preview */}
          <div>
            <div className="sticky top-24">
              <h3 className="font-semibold text-foreground mb-4">Preview</h3>
              <ResumePreview resumeData={resumeData} template={selectedTemplate} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
