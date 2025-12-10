"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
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

export default function ResumeInputForm({ resumeData, setResumeData }: Props) {
  const [expandedSections, setExpandedSections] = useState({
    personal: true,
    experience: false,
    education: false,
    skills: false,
  })

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  const updateBasicInfo = (field: string, value: string) => {
    setResumeData({
      ...resumeData,
      [field]: value,
    })
  }

  const addExperience = () => {
    setResumeData({
      ...resumeData,
      experience: [
        ...resumeData.experience,
        { id: Date.now().toString(), company: "", position: "", duration: "", description: "" },
      ],
    })
  }

  const updateExperience = (id: string, field: string, value: string) => {
    setResumeData({
      ...resumeData,
      experience: resumeData.experience.map((exp) => (exp.id === id ? { ...exp, [field]: value } : exp)),
    })
  }

  const removeExperience = (id: string) => {
    setResumeData({
      ...resumeData,
      experience: resumeData.experience.filter((exp) => exp.id !== id),
    })
  }

  const addEducation = () => {
    setResumeData({
      ...resumeData,
      education: [...resumeData.education, { id: Date.now().toString(), school: "", degree: "", field: "", year: "" }],
    })
  }

  const updateEducation = (id: string, field: string, value: string) => {
    setResumeData({
      ...resumeData,
      education: resumeData.education.map((edu) => (edu.id === id ? { ...edu, [field]: value } : edu)),
    })
  }

  const removeEducation = (id: string) => {
    setResumeData({
      ...resumeData,
      education: resumeData.education.filter((edu) => edu.id !== id),
    })
  }

  const addSkill = (skill: string) => {
    if (skill.trim() && !resumeData.skills.includes(skill.trim())) {
      setResumeData({
        ...resumeData,
        skills: [...resumeData.skills, skill.trim()],
      })
    }
  }

  const removeSkill = (skill: string) => {
    setResumeData({
      ...resumeData,
      skills: resumeData.skills.filter((s) => s !== skill),
    })
  }

  return (
    <div className="space-y-4">
      {/* Personal Information */}
      <Card className="p-4 border-border/50">
        <button
          onClick={() => toggleSection("personal")}
          className="w-full text-left font-semibold text-foreground flex justify-between items-center"
        >
          Personal Information
          <span>{expandedSections.personal ? "−" : "+"}</span>
        </button>
        {expandedSections.personal && (
          <div className="mt-4 space-y-3">
            <Input
              placeholder="Full Name"
              value={resumeData.fullName}
              onChange={(e) => updateBasicInfo("fullName", e.target.value)}
            />
            <div className="grid grid-cols-2 gap-2">
              <Input
                placeholder="Email"
                value={resumeData.email}
                onChange={(e) => updateBasicInfo("email", e.target.value)}
              />
              <Input
                placeholder="Phone"
                value={resumeData.phone}
                onChange={(e) => updateBasicInfo("phone", e.target.value)}
              />
            </div>
            <Input
              placeholder="Location"
              value={resumeData.location}
              onChange={(e) => updateBasicInfo("location", e.target.value)}
            />
            <Textarea
              placeholder="Professional Summary (2-3 lines)"
              value={resumeData.professional_summary}
              onChange={(e) => updateBasicInfo("professional_summary", e.target.value)}
              className="min-h-24"
            />
          </div>
        )}
      </Card>

      {/* Experience */}
      <Card className="p-4 border-border/50">
        <button
          onClick={() => toggleSection("experience")}
          className="w-full text-left font-semibold text-foreground flex justify-between items-center"
        >
          Experience ({resumeData.experience.length})<span>{expandedSections.experience ? "−" : "+"}</span>
        </button>
        {expandedSections.experience && (
          <div className="mt-4 space-y-4">
            {resumeData.experience.map((exp) => (
              <div key={exp.id} className="p-3 bg-secondary/50 rounded-lg space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <Input
                    placeholder="Company"
                    value={exp.company}
                    onChange={(e) => updateExperience(exp.id, "company", e.target.value)}
                    size="sm"
                  />
                  <Input
                    placeholder="Position"
                    value={exp.position}
                    onChange={(e) => updateExperience(exp.id, "position", e.target.value)}
                    size="sm"
                  />
                </div>
                <Input
                  placeholder="Duration (e.g., Jan 2022 - Dec 2023)"
                  value={exp.duration}
                  onChange={(e) => updateExperience(exp.id, "duration", e.target.value)}
                  size="sm"
                />
                <Textarea
                  placeholder="Job description and achievements..."
                  value={exp.description}
                  onChange={(e) => updateExperience(exp.id, "description", e.target.value)}
                  className="min-h-20"
                />
                <Button variant="destructive" size="sm" onClick={() => removeExperience(exp.id)} className="w-full">
                  Remove
                </Button>
              </div>
            ))}
            <Button onClick={addExperience} variant="outline" className="w-full bg-transparent">
              + Add Experience
            </Button>
          </div>
        )}
      </Card>

      {/* Education */}
      <Card className="p-4 border-border/50">
        <button
          onClick={() => toggleSection("education")}
          className="w-full text-left font-semibold text-foreground flex justify-between items-center"
        >
          Education ({resumeData.education.length})<span>{expandedSections.education ? "−" : "+"}</span>
        </button>
        {expandedSections.education && (
          <div className="mt-4 space-y-4">
            {resumeData.education.map((edu) => (
              <div key={edu.id} className="p-3 bg-secondary/50 rounded-lg space-y-2">
                <Input
                  placeholder="School/University"
                  value={edu.school}
                  onChange={(e) => updateEducation(edu.id, "school", e.target.value)}
                  size="sm"
                />
                <div className="grid grid-cols-2 gap-2">
                  <Input
                    placeholder="Degree"
                    value={edu.degree}
                    onChange={(e) => updateEducation(edu.id, "degree", e.target.value)}
                    size="sm"
                  />
                  <Input
                    placeholder="Field of Study"
                    value={edu.field}
                    onChange={(e) => updateEducation(edu.id, "field", e.target.value)}
                    size="sm"
                  />
                </div>
                <Input
                  placeholder="Graduation Year"
                  value={edu.year}
                  onChange={(e) => updateEducation(edu.id, "year", e.target.value)}
                  size="sm"
                />
                <Button variant="destructive" size="sm" onClick={() => removeEducation(edu.id)} className="w-full">
                  Remove
                </Button>
              </div>
            ))}
            <Button onClick={addEducation} variant="outline" className="w-full bg-transparent">
              + Add Education
            </Button>
          </div>
        )}
      </Card>

      {/* Skills */}
      <Card className="p-4 border-border/50">
        <button
          onClick={() => toggleSection("skills")}
          className="w-full text-left font-semibold text-foreground flex justify-between items-center"
        >
          Skills ({resumeData.skills.length})<span>{expandedSections.skills ? "−" : "+"}</span>
        </button>
        {expandedSections.skills && (
          <div className="mt-4 space-y-3">
            <div className="flex gap-2">
              <Input
                id="skill-input"
                placeholder="Add a skill..."
                onKeyPress={(e) => {
                  if (e.key === "Enter") {
                    addSkill((e.target as HTMLInputElement).value)
                    ;(e.target as HTMLInputElement).value = ""
                  }
                }}
              />
              <Button
                onClick={() => {
                  const input = document.getElementById("skill-input") as HTMLInputElement
                  addSkill(input.value)
                  input.value = ""
                }}
              >
                Add
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {resumeData.skills.map((skill) => (
                <div
                  key={skill}
                  className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm flex items-center gap-2"
                >
                  {skill}
                  <button onClick={() => removeSkill(skill)} className="hover:text-primary/70 transition">
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </Card>
    </div>
  )
}
