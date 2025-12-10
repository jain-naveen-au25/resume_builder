"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import ResumeBuilder from "@/components/resume-builder"

export default function Home() {
  const [showBuilder, setShowBuilder] = useState(false)

  if (showBuilder) {
    return <ResumeBuilder />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/30">
      <header className="border-b border-border/50 bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">AI</span>
            </div>
            <h1 className="text-2xl font-bold text-foreground">Resume Builder</h1>
          </div>
          <nav className="flex gap-6 items-center">
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition">
              Features
            </a>
            <a href="#templates" className="text-sm text-muted-foreground hover:text-foreground transition">
              Templates
            </a>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Hero Section */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            Create Your Perfect Resume with AI
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
            Upload your resume or fill it manually. Get AI-powered suggestions, choose from 12 professional templates,
            and score your resume against job descriptions.
          </p>
          <Button
            size="lg"
            onClick={() => setShowBuilder(true)}
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg"
          >
            Start Building Your Resume
          </Button>
        </div>

        {/* Features Section */}
        <section id="features" className="mb-20">
          <h3 className="text-3xl font-bold text-foreground mb-12 text-center">Powerful Features</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="p-6 border-border/50 hover:border-primary/50 transition">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-primary text-xl">📄</span>
              </div>
              <h4 className="font-semibold text-foreground mb-2">Upload or Manual Entry</h4>
              <p className="text-muted-foreground text-sm">
                Upload your existing resume or manually fill in your professional details with an intuitive form.
              </p>
            </Card>

            <Card className="p-6 border-border/50 hover:border-primary/50 transition">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-primary text-xl">✨</span>
              </div>
              <h4 className="font-semibold text-foreground mb-2">AI Content Assistant</h4>
              <p className="text-muted-foreground text-sm">
                Get AI-powered suggestions to improve your bullet points, descriptions, and professional language.
              </p>
            </Card>

            <Card className="p-6 border-border/50 hover:border-primary/50 transition">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-primary text-xl">🎨</span>
              </div>
              <h4 className="font-semibold text-foreground mb-2">12 Professional Templates</h4>
              <p className="text-muted-foreground text-sm">
                Choose from carefully designed, ATS-friendly templates that make your resume stand out.
              </p>
            </Card>

            <Card className="p-6 border-border/50 hover:border-primary/50 transition">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-primary text-xl">🎯</span>
              </div>
              <h4 className="font-semibold text-foreground mb-2">Resume Scoring</h4>
              <p className="text-muted-foreground text-sm">
                Paste a job description and get a compatibility score with detailed insights on improvements.
              </p>
            </Card>

            <Card className="p-6 border-border/50 hover:border-primary/50 transition">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-primary text-xl">📊</span>
              </div>
              <h4 className="font-semibold text-foreground mb-2">Real-time Preview</h4>
              <p className="text-muted-foreground text-sm">
                See your resume update in real-time as you make changes with instant preview.
              </p>
            </Card>

            <Card className="p-6 border-border/50 hover:border-primary/50 transition">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-primary text-xl">⬇️</span>
              </div>
              <h4 className="font-semibold text-foreground mb-2">Download as PDF</h4>
              <p className="text-muted-foreground text-sm">
                Export your resume as a PDF file that's ready to submit to employers.
              </p>
            </Card>
          </div>
        </section>

        {/* Templates Preview */}
        <section id="templates" className="mb-20">
          <h3 className="text-3xl font-bold text-foreground mb-12 text-center">Choose Your Template</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="p-6 border-border/50 hover:border-primary/50 transition cursor-pointer group">
                <div className="aspect-[8.5/11] bg-gradient-to-br from-muted to-muted/50 rounded-lg mb-4 flex items-center justify-center border border-border/50 group-hover:border-primary/50 transition">
                  <span className="text-muted-foreground">Template {i}</span>
                </div>
                <p className="text-center text-sm text-muted-foreground">Professional Template {i}</p>
              </Card>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-border/50 bg-secondary/30 mt-20 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-muted-foreground">
          <p>Built with AI. Powered by Google Gemini API.</p>
        </div>
      </footer>
    </div>
  )
}
