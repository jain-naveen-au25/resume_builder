import { generateText } from "ai"

export async function POST(request: Request) {
  try {
    const { resume, jobDescription } = await request.json()

    const prompt = `
You are an expert recruiter and ATS (Applicant Tracking System) optimizer.

Analyze how well this resume matches the job description and provide:
1. A compatibility score (0-100)
2. Specific feedback about strengths
3. Up to 5 missing skills mentioned in the job description
4. Up to 3 actionable recommendations

Resume:
${JSON.stringify(resume)}

Job Description:
${jobDescription}

Respond in this exact JSON format:
{
  "score": number,
  "feedback": ["strength 1", "strength 2", "strength 3"],
  "missingSkills": ["skill1", "skill2", "skill3"],
  "recommendations": ["recommendation1", "recommendation2", "recommendation3"]
}
`

    const { text } = await generateText({
      model: "openai/gpt-4-mini",
      prompt,
      system: "You are an expert recruiter. Respond with valid JSON only.",
    })

    const result = JSON.parse(text)
    return Response.json(result)
  } catch (error) {
    console.error("Score Resume Error:", error)
    return Response.json({ error: "Failed to score resume" }, { status: 500 })
  }
}
