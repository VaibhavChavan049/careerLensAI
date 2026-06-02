'use client'
import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { analyzeResume } from '@/lib/api'
import toast from 'react-hot-toast'
import { Upload, FileText, Zap, CheckCircle, XCircle, AlertCircle, ChevronRight, RotateCcw } from 'lucide-react'

interface AnalysisResult {
  atsScore: number
  atsBreakdown: { category: string; score: number; feedback: string }[]
  matchedSkills: string[]
  missingSkills: string[]
  suggestions: string[]
  roadmap: { phase: string; skills: string[]; duration: string; priority: 'High' | 'Medium' | 'Low' }[]
  summary: string
}

const ScoreRing = ({ score }: { score: number }) => {
  const radius = 54
  const circ = 2 * Math.PI * radius
  const offset = circ - (score / 100) * circ
  const color = score >= 75 ? '#10b981' : score >= 50 ? '#f59e0b' : '#f43f5e'
  
  return (
    <div className="flex flex-col items-center">
      <svg width="140" height="140" viewBox="0 0 140 140" className="score-ring">
        <circle cx="70" cy="70" r={radius} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="10" />
        <circle
          cx="70" cy="70" r={radius} fill="none"
          stroke={color} strokeWidth="10"
          strokeDasharray={circ} strokeDashoffset={offset}
          strokeLinecap="round"
          transform="rotate(-90 70 70)"
          style={{ transition: 'stroke-dashoffset 1.5s cubic-bezier(0.22,1,0.36,1)' }}
        />
        <text x="70" y="65" textAnchor="middle" fill={color} fontSize="28" fontWeight="bold" fontFamily="Clash Display, sans-serif">{score}</text>
        <text x="70" y="82" textAnchor="middle" fill="#94a3b8" fontSize="11">ATS Score</text>
      </svg>
      <p className="text-sm font-medium mt-1" style={{ color }}>
        {score >= 75 ? '🎉 Excellent' : score >= 50 ? '⚠️ Needs Work' : '❌ Low Match'}
      </p>
    </div>
  )
}

export default function ResumePage() {
  const [file, setFile] = useState<File | null>(null)
  const [jobDesc, setJobDesc] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<AnalysisResult | null>(null)

  const onDrop = useCallback((accepted: File[]) => {
    if (accepted[0]) { setFile(accepted[0]); toast.success('Resume uploaded!') }
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop, accept: { 'application/pdf': ['.pdf'] }, maxFiles: 1, maxSize: 5 * 1024 * 1024,
    onDropRejected: () => toast.error('Only PDF files under 5MB are allowed'),
  })

  const handleAnalyze = async () => {
    if (!file) { toast.error('Please upload your resume PDF'); return }
    if (!jobDesc.trim() || jobDesc.length < 50) { toast.error('Please paste a complete job description (min 50 chars)'); return }
    
    setLoading(true)
    try {
      const fd = new FormData()
      fd.append('resume', file)
      fd.append('jobDescription', jobDesc)
      const data = await analyzeResume(fd)
      setResult(data)
      toast.success('Analysis complete!')
    } catch (err: any) {
      toast.error(err?.response?.data?.error || 'Analysis failed. Check backend is running.')
    } finally {
      setLoading(false)
    }
  }

  const reset = () => { setFile(null); setJobDesc(''); setResult(null) }

  if (result) return <ResultView result={result} onReset={reset} />

  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2" style={{ fontFamily: 'Clash Display, sans-serif' }}>
          Resume <span className="gradient-text">Analyzer</span>
        </h1>
        <p className="text-slate-400">Upload your resume and paste a job description to get your ATS score and skill gap analysis.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {/* File upload */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-3">1. Upload Resume (PDF)</label>
          <div
            {...getRootProps()}
            className="rounded-2xl p-8 text-center cursor-pointer transition-all"
            style={{
              border: `2px dashed ${isDragActive ? '#0ba5ec' : file ? '#10b981' : 'rgba(255,255,255,0.1)'}`,
              background: isDragActive ? 'rgba(11,165,236,0.05)' : file ? 'rgba(16,185,129,0.05)' : 'rgba(255,255,255,0.02)',
              minHeight: '180px',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            }}
          >
            <input {...getInputProps()} />
            {file ? (
              <>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-3" style={{ background: 'rgba(16,185,129,0.2)' }}>
                  <FileText size={22} style={{ color: '#10b981' }} />
                </div>
                <p className="text-white font-medium text-sm">{file.name}</p>
                <p className="text-slate-400 text-xs mt-1">{(file.size / 1024).toFixed(0)} KB • PDF</p>
                <p className="text-emerald-400 text-xs mt-2">✓ Ready to analyze</p>
              </>
            ) : (
              <>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-3" style={{ background: 'rgba(11,165,236,0.1)' }}>
                  <Upload size={22} style={{ color: '#0ba5ec' }} />
                </div>
                <p className="text-slate-300 font-medium">{isDragActive ? 'Drop it here!' : 'Drop PDF here'}</p>
                <p className="text-slate-500 text-sm mt-1">or click to browse</p>
                <p className="text-slate-600 text-xs mt-2">Max 5MB • PDF only</p>
              </>
            )}
          </div>
        </div>

        {/* Job description */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-3">2. Paste Job Description</label>
          <textarea
            value={jobDesc}
            onChange={e => setJobDesc(e.target.value)}
            placeholder="Paste the full job description here...&#10;&#10;Include: role, responsibilities, required skills, qualifications etc."
            className="w-full h-[180px] px-4 py-3 rounded-2xl text-slate-200 placeholder-slate-500 text-sm outline-none resize-none transition-all"
            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', lineHeight: 1.6 }}
            onFocus={e => e.target.style.borderColor = '#0ba5ec'}
            onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
          />
          <p className="text-xs text-slate-500 mt-1">{jobDesc.length} characters {jobDesc.length < 50 ? '(min 50)' : '✓'}</p>
        </div>
      </div>

      <button
        onClick={handleAnalyze}
        disabled={loading || !file || jobDesc.length < 50}
        className="btn-primary w-full flex items-center justify-center gap-3 py-4 text-base"
        style={{ borderRadius: '14px', opacity: loading || !file || jobDesc.length < 50 ? 0.5 : 1, cursor: loading || !file || jobDesc.length < 50 ? 'not-allowed' : 'pointer' }}
      >
        {loading ? (
          <>
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Analyzing with AI...
          </>
        ) : (
          <>
            <Zap size={20} />
            Analyze Resume
          </>
        )}
      </button>

      {loading && (
        <div className="mt-6 glass-card p-5 text-center">
          <p className="text-slate-400 text-sm">🤖 Gemini AI is reading your resume, comparing with the job description, and generating your personalized analysis...</p>
        </div>
      )}
    </div>
  )
}

function ResultView({ result, onReset }: { result: AnalysisResult; onReset: () => void }) {
  const priorityColor = { High: '#f43f5e', Medium: '#f59e0b', Low: '#10b981' }

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto animate-fade-in">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white" style={{ fontFamily: 'Clash Display, sans-serif' }}>Analysis <span className="gradient-text">Results</span></h1>
          <p className="text-slate-400 mt-1">Here&apos;s what Gemini AI found in your resume</p>
        </div>
        <button onClick={onReset} className="btn-ghost flex items-center gap-2 text-sm px-4 py-2">
          <RotateCcw size={15} /> Analyze Again
        </button>
      </div>

      {/* Score + Summary */}
      <div className="grid md:grid-cols-3 gap-6 mb-6">
        <div className="glass-card p-6 flex items-center justify-center">
          <ScoreRing score={result.atsScore} />
        </div>
        <div className="glass-card p-6 md:col-span-2">
          <h3 className="text-lg font-bold text-white mb-3" style={{ fontFamily: 'Clash Display, sans-serif' }}>AI Summary</h3>
          <p className="text-slate-300 text-sm leading-relaxed">{result.summary}</p>
          {result.atsBreakdown && (
            <div className="mt-4 space-y-2">
              {result.atsBreakdown.map((b) => (
                <div key={b.category}>
                  <div className="flex justify-between text-xs text-slate-400 mb-1">
                    <span>{b.category}</span><span>{b.score}%</span>
                  </div>
                  <div className="h-1.5 rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
                    <div className="h-full rounded-full progress-bar" style={{ width: `${b.score}%`, background: 'linear-gradient(90deg, #0ba5ec, #8b5cf6)' }} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Skills */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="glass-card p-6">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2" style={{ fontFamily: 'Clash Display, sans-serif' }}>
            <CheckCircle size={18} style={{ color: '#10b981' }} /> Matched Skills
          </h3>
          <div className="flex flex-wrap gap-2">
            {result.matchedSkills.map(s => (
              <span key={s} className="skill-badge match">{s}</span>
            ))}
          </div>
        </div>
        <div className="glass-card p-6">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2" style={{ fontFamily: 'Clash Display, sans-serif' }}>
            <XCircle size={18} style={{ color: '#f43f5e' }} /> Missing Skills
          </h3>
          <div className="flex flex-wrap gap-2">
            {result.missingSkills.map(s => (
              <span key={s} className="skill-badge gap">{s}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Suggestions */}
      <div className="glass-card p-6 mb-6">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2" style={{ fontFamily: 'Clash Display, sans-serif' }}>
          <AlertCircle size={18} style={{ color: '#f59e0b' }} /> AI Improvement Suggestions
        </h3>
        <div className="space-y-3">
          {result.suggestions.map((s, i) => (
            <div key={i} className="flex items-start gap-3 p-3 rounded-xl" style={{ background: 'rgba(245,158,11,0.05)', border: '1px solid rgba(245,158,11,0.1)' }}>
              <span className="text-amber-400 font-bold text-sm mt-0.5">{i + 1}.</span>
              <p className="text-slate-300 text-sm leading-relaxed">{s}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Roadmap */}
      {result.roadmap && (
        <div className="glass-card p-6">
          <h3 className="text-lg font-bold text-white mb-6" style={{ fontFamily: 'Clash Display, sans-serif' }}>
            🗺️ Personalized Learning Roadmap
          </h3>
          <div className="space-y-4">
            {result.roadmap.map((phase, i) => (
              <div key={i} className="relative pl-12">
                {i < result.roadmap.length - 1 && (
                  <div className="absolute left-4 top-10 bottom-0 w-0.5 roadmap-line" />
                )}
                <div className="absolute left-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ background: 'linear-gradient(135deg, #0ba5ec, #8b5cf6)' }}>{i + 1}</div>
                <div className="p-4 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-bold text-white text-sm">{phase.phase}</h4>
                    <div className="flex items-center gap-2">
                      <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: `${priorityColor[phase.priority]}20`, color: priorityColor[phase.priority] }}>{phase.priority}</span>
                      <span className="text-xs text-slate-500">{phase.duration}</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {phase.skills.map(s => <span key={s} className="skill-badge learning">{s}</span>)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
