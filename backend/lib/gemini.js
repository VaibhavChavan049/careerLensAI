const { GoogleGenerativeAI } = require('@google/generative-ai')

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)

async function generateWithGemini(prompt, systemInstruction = '') {
  const model = genAI.getGenerativeModel({
    model: 'gemini-2.0-flash',
    systemInstruction: systemInstruction || 'You are CareerLens AI, an expert career coach and ATS specialist. Always respond with accurate, actionable career advice.',
  })

  const result = await model.generateContent(prompt)
  return result.response.text()
}

async function analyzeResumeWithGemini(resumeText, jobDescription) {
  const prompt = `
You are an expert ATS (Applicant Tracking System) specialist and career coach.

Analyze this resume against the job description and provide a comprehensive analysis.

RESUME:
${resumeText}

JOB DESCRIPTION:
${jobDescription}

Respond ONLY with a valid JSON object (no markdown, no backticks) in this exact format:
{
  "atsScore": <number 0-100>,
  "atsBreakdown": [
    { "category": "Keyword Match", "score": <0-100>, "feedback": "<brief feedback>" },
    { "category": "Skills Alignment", "score": <0-100>, "feedback": "<brief feedback>" },
    { "category": "Experience Level", "score": <0-100>, "feedback": "<brief feedback>" },
    { "category": "Format & Structure", "score": <0-100>, "feedback": "<brief feedback>" }
  ],
  "matchedSkills": ["skill1", "skill2", ...],
  "missingSkills": ["skill1", "skill2", ...],
  "suggestions": [
    "Specific suggestion 1",
    "Specific suggestion 2",
    "Specific suggestion 3",
    "Specific suggestion 4",
    "Specific suggestion 5"
  ],
  "summary": "<2-3 sentence professional summary of the match quality and main findings>",
  "roadmap": [
    {
      "phase": "Phase name",
      "skills": ["skill1", "skill2"],
      "duration": "X weeks",
      "priority": "High"
    }
  ]
}
`
  const text = await generateWithGemini(prompt)
  const clean = text.replace(/```json|```/g, '').trim()
  return JSON.parse(clean)
}

async function generateInterviewQuestion(role, jobDescription, resumeText, previousQuestions = []) {
  const prompt = `
You are an experienced technical and behavioral interviewer for ${role} positions.

Job Description: ${jobDescription}
${resumeText ? `Candidate Resume: ${resumeText}` : ''}
${previousQuestions.length > 0 ? `Previous questions asked (don't repeat): ${previousQuestions.join(', ')}` : ''}

Generate ONE unique interview question for this role. Mix technical, behavioral, and situational questions.
Return ONLY the question text, nothing else.
`
  return await generateWithGemini(prompt)
}

async function analyzeInterviewAnswer(question, answer, role) {
  const prompt = `
You are an expert interviewer evaluating a candidate for ${role}.

Question: ${question}
Candidate's Answer: ${answer}

Provide constructive feedback and a score. Respond ONLY with JSON:
{
  "feedback": "<2-3 sentences of constructive feedback on what was good and what could be improved>",
  "score": <1-5 integer>,
  "strengths": ["strength1"],
  "improvements": ["area to improve"]
}
`
  const text = await generateWithGemini(prompt)
  const clean = text.replace(/```json|```/g, '').trim()
  return JSON.parse(clean)
}

async function generateColdEmailWithGemini({ resumeText, jobDescription, recruiterName, companyName }) {
  const prompt = `
You are an expert career coach specializing in job search outreach.

Generate a personalized cold email and LinkedIn message for a job application.

Company: ${companyName}
${recruiterName ? `Recruiter: ${recruiterName}` : 'Recruiter: (unknown)'}
Job Description: ${jobDescription}
${resumeText ? `Applicant Resume: ${resumeText}` : ''}

Respond ONLY with JSON (no markdown):
{
  "subject": "<compelling email subject line>",
  "coldEmail": "<full professional cold email, 150-200 words, personalized, with clear CTA>",
  "linkedinMessage": "<LinkedIn connection message, max 300 characters, friendly and direct>"
}
`
  const text = await generateWithGemini(prompt)
  const clean = text.replace(/```json|```/g, '').trim()
  return JSON.parse(clean)
}

module.exports = {
  generateWithGemini,
  analyzeResumeWithGemini,
  generateInterviewQuestion,
  analyzeInterviewAnswer,
  generateColdEmailWithGemini,
}
