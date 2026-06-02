const express = require('express')
const { v4: uuidv4 } = require('uuid')
const { authMiddleware } = require('../middleware/auth')
const { generateInterviewQuestion, analyzeInterviewAnswer } = require('../lib/gemini')
const prisma = require('../lib/prisma')

const router = express.Router()

// In-memory session store (use Redis in production)
const sessions = new Map()

// POST /api/interview/start
router.post('/start', authMiddleware, async (req, res) => {
  try {
    const { resumeText = '', jobDescription, role } = req.body
    if (!role || !jobDescription) {
      return res.status(400).json({ error: 'Role and job description are required' })
    }

    const sessionId = uuidv4()
    const question = await generateInterviewQuestion(role, jobDescription, resumeText)

    sessions.set(sessionId, {
      userId: req.user.id,
      role,
      jobDescription,
      resumeText,
      questions: [question],
      answers: [],
      scores: [],
      questionCount: 1,
    })

    // Save session to DB
    await prisma.interviewSession.create({
      data: { id: sessionId, userId: req.user.id, role, questionsAsked: 1 }
    })

    res.json({ sessionId, question })
  } catch (err) {
    console.error('Interview start error:', err.message)
    res.status(500).json({ error: 'Failed to start interview' })
  }
})

// POST /api/interview/answer
router.post('/answer', authMiddleware, async (req, res) => {
  try {
    const { sessionId, question, answer } = req.body
    if (!sessionId || !answer) {
      return res.status(400).json({ error: 'SessionId and answer are required' })
    }

    const session = sessions.get(sessionId)
    if (!session) return res.status(404).json({ error: 'Session not found or expired' })

    // Analyze the answer
    const analysis = await analyzeInterviewAnswer(question, answer, session.role)
    session.answers.push(answer)
    session.scores.push(analysis.score)

    const MAX_QUESTIONS = 5
    let nextQuestion = null
    let completed = false

    if (session.questionCount < MAX_QUESTIONS) {
      nextQuestion = await generateInterviewQuestion(
        session.role,
        session.jobDescription,
        session.resumeText,
        session.questions
      )
      session.questions.push(nextQuestion)
      session.questionCount++
    } else {
      completed = true
      const avgScore = session.scores.reduce((a, b) => a + b, 0) / session.scores.length
      await prisma.interviewSession.update({
        where: { id: sessionId },
        data: { questionsAsked: session.questionCount, avgScore, completed: true }
      })
      sessions.delete(sessionId)
    }

    res.json({
      feedback: analysis.feedback,
      score: analysis.score,
      strengths: analysis.strengths,
      improvements: analysis.improvements,
      nextQuestion,
      completed,
      questionNum: session.questionCount,
    })
  } catch (err) {
    console.error('Interview answer error:', err.message)
    res.status(500).json({ error: 'Failed to process answer' })
  }
})

module.exports = router
