import { generateText } from "ai"

export async function POST(request: Request) {
  try {
    const { field, content } = await request.json()

    let prompt = ""
    if (field === "summary") {
      prompt = `Improve this professional summary to be more impactful and compelling for a resume. Keep it to 2-3 sentences:\n\n${content}`
    } else if (field === "experience") {
      prompt = `Improve these work experience bullet points to be more professional and impactful using action verbs and quantifiable results:\n\n${content}`
    }

    const { text } = await generateText({
      model: "openai/gpt-4-mini",
      prompt,
      system: "You are a professional resume writer. Provide only the improved text without any explanations.",
    })

    return Response.json({ suggestion: text })
  } catch (error) {
    console.error("AI Suggestion Error:", error)
    return Response.json({ error: "Failed to generate suggestion" }, { status: 500 })
  }
}
