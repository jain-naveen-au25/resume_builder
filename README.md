# AI-Powered Resume Builder

A modern, professional resume builder powered by AI that helps you create, optimize, and score your resume against job descriptions. Built with Next.js, React, and Google AI.

## 🌟 Features

- **Multiple Input Methods**: Upload an existing resume or manually fill in your professional details
- **12 Professional Templates**: Choose from carefully designed, ATS-friendly resume templates
- **AI-Powered Content Assistant**: Get intelligent suggestions to improve your professional summary and work experience descriptions
- **Resume Scoring Engine**: Paste any job description to get a compatibility score and see missing skills
- **Real-time Preview**: See your resume update instantly as you make changes
- **PDF Export**: Download your polished resume as a professional PDF file
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

## 🚀 Getting Started

### Prerequisites

Before you begin, make sure you have:
- Node.js (v18 or higher)
- npm or yarn package manager
- An API key for AI functionality

### Step 1: Get Your API Key

You have two options:

#### Option A: Using OpenAI (Recommended - Through Vercel AI Gateway)

1. Go to [OpenAI Platform](https://platform.openai.com/api-keys)
2. Sign up or log in to your account
3. Click on "API keys" in the left sidebar
4. Click "Create new secret key"
5. Copy your API key

#### Option B: Using Google Gemini API

1. Visit [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Click "Create API Key"
3. Select or create a project
4. Copy your API key

### Step 2: Clone and Install

\`\`\`bash
# Clone the repository
git clone <repository-url>
cd resume-builder

# Install dependencies
npm install
# or
yarn install
\`\`\`

### Step 3: Set Up Environment Variables

1. Create a \`.env.local\` file in the root directory:

\`\`\`bash
cp .env.example .env.local
\`\`\`

2. Add your API key to the \`.env.local\` file:

**For OpenAI (Recommended):**
\`\`\`
OPENAI_API_KEY=sk_your_api_key_here
\`\`\`

**For Google Gemini API:**
\`\`\`
GOOGLE_GENERATIVE_AI_API_KEY=your_google_api_key_here
\`\`\`

### Step 4: Run Locally

\`\`\`bash
# Start the development server
npm run dev
# or
yarn dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## 📖 How to Use

### Creating Your Resume

1. **Click "Start Building Your Resume"** on the homepage
2. **Fill in Personal Information**: Add your name, email, phone, and location
3. **Add Professional Summary**: Write a brief overview of your professional background
4. **Add Work Experience**: Include your job title, company, duration, and key achievements
5. **Add Education**: List your degrees, schools, and graduation years
6. **Add Skills**: Add technical and soft skills relevant to your target roles

### Using AI Assistance

1. Go to the **"AI Help"** tab
2. Select the section you want to improve (Professional Summary or Work Experience)
3. Click **"Get AI Suggestion"** to receive AI-generated improvements
4. Review the suggestion and click **"Apply Suggestion"** to update your resume
5. You can edit the suggestion before applying if needed

### Scoring Your Resume

1. Go to the **"Score"** tab
2. Copy a job description from LinkedIn, Indeed, or any job board
3. Paste it into the text area
4. Click **"Calculate Score"** to analyze compatibility
5. Review:
   - **Match Score**: Overall compatibility percentage
   - **Missing Skills**: Skills mentioned in the job that aren't in your resume
   - **Recommendations**: Specific actions to improve your match

### Choosing a Template

1. In the left panel under **"Choose Template"**, browse available designs
2. Click on any template to see the preview update instantly
3. Templates include:
   - **Modern**: Contemporary design with clean lines
   - **Classic**: Traditional professional layout
   - **Minimal**: Simple and focused
   - **Creative**: Bold and eye-catching
   - **Executive**: Formal corporate style
   - **Academic**: Research-focused layout
   - **Technical**: Developer-friendly format
   - **Hybrid**: Balanced combination
   - **ATS-Optimized**: Designed to pass applicant tracking systems
   - **Visual**: Includes visual elements
   - **Compact**: Space-efficient layout
   - **Elegant**: Sophisticated design

### Downloading Your Resume

1. Click the **"Download as PDF"** button below the preview
2. Your resume will be saved to your downloads folder with your name as the filename

## 🛠️ Project Structure

\`\`\`
resume-builder/
├── app/
│   ├── page.tsx                 # Homepage
│   ├── layout.tsx              # Root layout
│   ├── globals.css             # Global styles
│   ├── api/
│   │   ├── ai-suggest/         # AI content suggestion endpoint
│   │   └── score-resume/       # Resume scoring endpoint
│
├── components/
│   ├── resume-builder.tsx      # Main builder component
│   ├── resume-input-form.tsx   # Form for entering resume data
│   ├── resume-preview.tsx      # Resume preview and PDF export
│   ├── template-selector.tsx   # Template selection UI
│   ├── ai-assistant.tsx        # AI suggestion interface
│   ├── job-scorer.tsx          # Job matching scorer
│   └── ui/                     # Reusable UI components
│
├── lib/
│   └── utils.ts                # Utility functions
│
├── public/                      # Static files
├── .env.local                  # Environment variables (create this)
├── next.config.mjs             # Next.js configuration
├── package.json                # Dependencies
└── README.md                   # This file
\`\`\`

## 🤖 API Integration

The app uses two main API endpoints:

### 1. AI Suggestion Endpoint (`/api/ai-suggest`)

Provides AI-powered improvements for resume content.

**Request:**
\`\`\`json
{
  "field": "summary" | "experience",
  "content": "Your current text here"
}
\`\`\`

**Response:**
\`\`\`json
{
  "suggestion": "Improved text here"
}
\`\`\`

### 2. Resume Scoring Endpoint (`/api/score-resume`)

Analyzes resume-to-job compatibility.

**Request:**
\`\`\`json
{
  "resume": {
    "summary": "...",
    "experience": "...",
    "skills": [],
    "education": "..."
  },
  "jobDescription": "Full job description text"
}
\`\`\`

**Response:**
\`\`\`json
{
  "score": 85,
  "feedback": ["strength 1", "strength 2"],
  "missingSkills": ["skill1", "skill2"],
  "recommendations": ["recommendation1", "recommendation2"]
}
\`\`\`

## 🔧 Switching AI Models

### Using Google Gemini Instead of OpenAI

1. Update `/app/api/ai-suggest/route.ts`:

\`\`\`typescript
// Change from:
model: "openai/gpt-4-mini"

// To:
model: "google/gemini-2.0-flash"
\`\`\`

2. Update `/app/api/score-resume/route.ts` similarly

3. Update your `.env.local` to use Google's API key:

\`\`\`
GOOGLE_GENERATIVE_AI_API_KEY=your_key_here
\`\`\`

## 📦 Tech Stack

- **Frontend**: React 19, Next.js 16, TypeScript
- **Styling**: Tailwind CSS v4, shadcn/ui components
- **AI**: Vercel AI SDK, OpenAI or Google Gemini
- **Export**: html2pdf.js for PDF generation
- **Deployment**: Vercel (recommended)

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [Vercel Dashboard](https://vercel.com)
3. Click "New Project" and import your repository
4. Add environment variables in "Settings" > "Environment Variables"
5. Click "Deploy"

### Deploy to Other Platforms

The app can be deployed to any platform that supports Node.js:
- Netlify
- Railway
- Render
- AWS Amplify
- Google Cloud Run

## 🔐 Security Notes

- **API Keys**: Never commit your `.env.local` file to version control
- **API Rate Limiting**: Be aware of rate limits on your AI provider's free tier
- **Data Privacy**: Resume data is stored locally in your browser (not sent to our servers)
- **HTTPS**: Always use HTTPS in production

## 🐛 Troubleshooting

### "API key is not valid" error

- Double-check your API key is copied correctly (no extra spaces)
- Ensure the correct API key is set for your chosen AI model
- Verify the key has not expired

### Resume preview shows "undefined"

- Make sure you've filled in at least the "Full Name" field
- Check that all sections have valid data

### PDF download fails

- Try using a different browser (Chrome recommended)
- Ensure you have internet connectivity
- Check that pop-ups are not blocked

### AI suggestions not working

- Check your internet connection
- Verify your API key is valid and has credits
- Check the browser console (F12) for error messages

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Vercel AI SDK](https://sdk.vercel.ai)
- [OpenAI API](https://platform.openai.com/docs)
- [Google Gemini API](https://ai.google.dev)

## 💡 Tips for Best Results

1. **Use Action Verbs**: Start bullet points with powerful action verbs (Developed, Led, Implemented)
2. **Quantify Achievements**: Include numbers and metrics (Increased sales by 25%)
3. **Keep It Concise**: Use bullet points, not paragraphs
4. **Match Keywords**: Use skills from the job description
5. **One Page**: For entry-level, keep it to one page
6. **Proofread**: Always review for typos and errors
7. **Test ATS**: Use the ATS-Optimized template when unsure

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues and enhancement requests.

## 📄 License

This project is open source and available under the MIT License.

## 🎓 Educational Resources

For resume writing best practices, check out:
- [The Muse: Resume Tips](https://www.themuse.com/advice/resume)
- [Harvard's Resume Guide](https://huems.gse.harvard.edu/student-resources)
- [Indeed: Resume Guide](https://www.indeed.com/career-advice/resumes)

---

**Built with ❤️ using Next.js and AI**

Questions? Issues? Feel free to open an issue on GitHub!
