const express = require('express')
const { authMiddleware } = require('../middleware/auth')
const { generateColdEmailWithGemini } = require('../lib/gemini')
const prisma = require('../lib/prisma')

const router = express.Router()

// POST /api/coldemail/generate
router.post('/generate', authMiddleware, async (req, res) => {
  try {
    const { resumeText = '', jobDescription, recruiterName = '', companyName } = req.body

    if (!companyName || !jobDescription) {
      return res.status(400).json({ error: 'Company name and job description are required' })
    }

    const result = await generateColdEmailWithGemini({ resumeText, jobDescription, recruiterName, companyName })

    // Save to DB
    await prisma.coldEmail.create({
      data: {
        userId: req.user.id,
        companyName,
        recruiterName: recruiterName || null,
        emailContent: result.coldEmail,
        linkedinMessage: result.linkedinMessage,
        subject: result.subject || null,
      }
    })

    res.json(result)
  } catch (err) {
    console.error('Cold email error:', err.message)
    if (err.message.includes('JSON')) {
      return res.status(500).json({ error: 'AI response parsing failed. Try again.' })
    }
    res.status(500).json({ error: 'Failed to generate email' })
  }
})

// GET /api/coldemail/history
router.get('/history', authMiddleware, async (req, res) => {
  try {
    const emails = await prisma.coldEmail.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: 'desc' },
      take: 10,
    })
    res.json(emails)
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch history' })
  }
})

module.exports = router
