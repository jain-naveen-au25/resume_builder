"use client"

import { Button } from "@/components/ui/button"
import html2pdf from "html2pdf.js"
import { useRef } from "react"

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
  template: string
}

export default function ResumePreview({ resumeData, template }: Props) {
  const resumeRef = useRef<HTMLDivElement>(null)

  const downloadPDF = () => {
    const element = resumeRef.current
    if (!element) return

    const opt = {
      margin: 0.5,
      filename: `${resumeData.fullName || "resume"}.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "in", format: "letter", orientation: "portrait" },
    }

    html2pdf().set(opt).from(element).save()
  }

  return (
    <div className="space-y-4">
      <Button onClick={downloadPDF} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
        Download as PDF
      </Button>

      <div
        ref={resumeRef}
        className={`bg-white text-black p-8 rounded-lg shadow-lg min-h-[11in] ${
          template === "modern" ? "border-l-4 border-primary" : ""
        }`}
      >
        {/* Header */}
        <div className="mb-6 border-b-2 border-gray-300 pb-4">
          <h1 className="text-3xl font-bold text-gray-900">{resumeData.fullName || "Your Name"}</h1>
          <div className="flex gap-4 text-sm text-gray-600 mt-2">
            {resumeData.email && <span>{resumeData.email}</span>}
            {resumeData.phone && <span>{resumeData.phone}</span>}
            {resumeData.location && <span>{resumeData.location}</span>}
          </div>
        </div>

        {/* Professional Summary */}
        {resumeData.professional_summary && (
          <div className="mb-5">
            <h2 className="text-sm font-bold text-gray-900 uppercase mb-2">Professional Summary</h2>
            <p className="text-sm text-gray-700 leading-relaxed">{resumeData.professional_summary}</p>
          </div>
        )}

        {/* Experience */}
        {resumeData.experience.length > 0 && (
          <div className="mb-5">
            <h2 className="text-sm font-bold text-gray-900 uppercase mb-3">Experience</h2>
            <div className="space-y-3">
              {resumeData.experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-gray-900">{exp.position}</h3>
                      <p className="text-sm text-gray-600">{exp.company}</p>
                    </div>
                    <span className="text-sm text-gray-600">{exp.duration}</span>
                  </div>
                  <p className="text-sm text-gray-700 mt-1 whitespace-pre-wrap">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {resumeData.education.length > 0 && (
          <div className="mb-5">
            <h2 className="text-sm font-bold text-gray-900 uppercase mb-3">Education</h2>
            <div className="space-y-2">
              {resumeData.education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {edu.degree} in {edu.field}
                      </h3>
                      <p className="text-sm text-gray-600">{edu.school}</p>
                    </div>
                    <span className="text-sm text-gray-600">{edu.year}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills */}
        {resumeData.skills.length > 0 && (
          <div className="mb-5">
            <h2 className="text-sm font-bold text-gray-900 uppercase mb-2">Skills</h2>
            <p className="text-sm text-gray-700">{resumeData.skills.join(" • ")}</p>
          </div>
        )}
      </div>
    </div>
  )
}
