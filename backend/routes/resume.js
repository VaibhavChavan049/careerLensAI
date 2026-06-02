const express = require('express')
const multer = require('multer')
const pdfParse = require('pdf-parse')
const { authMiddleware } = require('../middleware/auth')
const { analyzeResumeWithGemini } = require('../lib/gemini')
const prisma = require('../lib/prisma')

const router = express.Router()

// Multer config — store in memory, max 5MB
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') cb(null, true)
    else cb(new Error('Only PDF files allowed'), false)
  },
})

// POST /api/resume/analyze
router.post('/analyze', authMiddleware, upload.single('resume'), async (req, res) => {
  try {
    const { jobDescription } = req.body
    if (!req.file) return res.status(400).json({ error: 'Resume PDF is required' })
    if (!jobDescription || jobDescription.length < 50) {
      return res.status(400).json({ error: 'Job description too short (min 50 chars)' })
    }

    // Extract text from PDF
    const pdfData = await pdfParse(req.file.buffer)
    const resumeText = pdfData.text.trim()

    if (!resumeText || resumeText.length < 100) {
      return res.status(400).json({ error: 'Could not extract text from PDF. Make sure it\'s not a scanned image.' })
    }

    // Analyze with Gemini
    const analysis = await analyzeResumeWithGemini(resumeText, jobDescription)

    // Save to DB
    const saved = await prisma.analysis.create({
      data: {
        userId: req.user.id,
        fileName: req.file.originalname,
        atsScore: analysis.atsScore,
        matchedSkills: analysis.matchedSkills || [],
        missingSkills: analysis.missingSkills || [],
        suggestions: analysis.suggestions || [],
        summary: analysis.summary || '',
        roadmapJson: analysis.roadmap || [],
        jobDescription: jobDescription.substring(0, 2000),
      }
    })

    res.json({
      ...analysis,
      roadmap: analysis.roadmap || [],
      id: saved.id,
    })
  } catch (err) {
    console.error('Resume analyze error:', err.message)
    if (err.message.includes('JSON')) {
      return res.status(500).json({ error: 'AI response parsing failed. Try again.' })
    }
    res.status(500).json({ error: err.message || 'Analysis failed' })
  }
})

// GET /api/resume/history
router.get('/history', authMiddleware, async (req, res) => {
  try {
    const analyses = await prisma.analysis.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: 'desc' },
      take: 10,
      select: {
        id: true, atsScore: true, fileName: true, summary: true,
        matchedSkills: true, missingSkills: true, createdAt: true,
      }
    })
    res.json(analyses)
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch history' })
  }
})

module.exports = router
