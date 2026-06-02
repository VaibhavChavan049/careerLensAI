'use client'
import { useState, useRef, useEffect } from 'react'
import { startInterview, sendInterviewAnswer } from '@/lib/api'
import toast from 'react-hot-toast'
import { Brain, Send, RotateCcw, ChevronRight, Star, Mic, MicOff } from 'lucide-react'

interface Message {
  role: 'ai' | 'user'
  content: string
  feedback?: string
  score?: number
}

export default function InterviewPage() {
  const [step, setStep] = useState<'setup' | 'interview'>('setup')
  const [role, setRole] = useState('')
  const [resumeText, setResumeText] = useState('')
  const [jobDesc, setJobDesc] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const [answer, setAnswer] = useState('')
  const [loading, setLoading] = useState(false)
  const [sessionId, setSessionId] = useState('')
  const [currentQ, setCurrentQ] = useState('')
  const [questionNum, setQuestionNum] = useState(0)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleStart = async () => {
    if (!role.trim()) { toast.error('Please enter a job role'); return }
    if (!jobDesc.trim()) { toast.error('Please paste a job description'); return }
    setLoading(true)
    try {
      const data = await startInterview({ resumeText, jobDescription: jobDesc, role })
      setSessionId(data.sessionId)
      setCurrentQ(data.question)
      setMessages([{ role: 'ai', content: data.question }])
      setQuestionNum(1)
      setStep('interview')
    } catch {
      toast.error('Failed to start interview. Check backend.')
    } finally {
      setLoading(false)
    }
  }

  const handleSend = async () => {
    if (!answer.trim()) return
    const userMsg = answer.trim()
    setAnswer('')
    setMessages(prev => [...prev, { role: 'user', content: userMsg }])
    setLoading(true)

    try {
      const data = await sendInterviewAnswer({ sessionId, question: currentQ, answer: userMsg })
      const aiMsgs: Message[] = []
      if (data.feedback) aiMsgs.push({ role: 'ai', content: data.feedback, score: data.score })
      if (data.nextQuestion) {
        aiMsgs.push({ role: 'ai', content: data.nextQuestion })
        setCurrentQ(data.nextQuestion)
        setQuestionNum(q => q + 1)
      } else if (data.completed) {
        aiMsgs.push({ role: 'ai', content: '✅ Great job! The interview is complete. Review your feedback above and keep practicing!' })
      }
      setMessages(prev => [...prev, ...aiMsgs])
    } catch {
      toast.error('Failed to send answer')
    } finally {
      setLoading(false)
    }
  }

  if (step === 'setup') {
    return (
      <div className="p-6 md:p-8 max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2" style={{ fontFamily: 'Clash Display, sans-serif' }}>
            AI Mock <span className="gradient-text">Interview</span>
          </h1>
          <p className="text-slate-400">Practice real interview questions powered by Gemini AI. Get instant feedback on your answers.</p>
        </div>

        <div className="glass-card p-8 space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Target Job Role *</label>
            <input
              value={role}
              onChange={e => setRole(e.target.value)}
              placeholder="e.g. Senior React Developer, Product Manager, Data Scientist"
              className="w-full px-4 py-3 rounded-xl text-white placeholder-slate-500 text-sm outline-none"
              style={{ background: '#1e293b', border: '1px solid rgba(255,255,255,0.08)' }}
              onFocus={e => e.target.style.borderColor = '#8b5cf6'}
              onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Job Description *</label>
            <textarea
              value={jobDesc}
              onChange={e => setJobDesc(e.target.value)}
              placeholder="Paste the job description here for tailored questions..."
              rows={5}
              className="w-full px-4 py-3 rounded-xl text-slate-200 placeholder-slate-500 text-sm outline-none resize-none"
              style={{ background: '#1e293b', border: '1px solid rgba(255,255,255,0.08)' }}
              onFocus={e => e.target.style.borderColor = '#8b5cf6'}
              onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Your Resume Text <span className="text-slate-500">(optional, for tailored questions)</span></label>
            <textarea
              value={resumeText}
              onChange={e => setResumeText(e.target.value)}
              placeholder="Paste your resume text for more personalized questions..."
              rows={4}
              className="w-full px-4 py-3 rounded-xl text-slate-200 placeholder-slate-500 text-sm outline-none resize-none"
              style={{ background: '#1e293b', border: '1px solid rgba(255,255,255,0.08)' }}
              onFocus={e => e.target.style.borderColor = '#8b5cf6'}
              onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
            />
          </div>

          <button
            onClick={handleStart}
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-4 text-base font-semibold text-white rounded-xl transition-all"
            style={{ background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)', opacity: loading ? 0.7 : 1 }}
          >
            {loading ? <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Starting...</> : <><Brain size={20} /> Start AI Interview</>}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-screen md:h-[calc(100vh-0px)] p-4 md:p-6 max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-xl font-bold text-white" style={{ fontFamily: 'Clash Display, sans-serif' }}>
            Mock Interview — <span style={{ color: '#8b5cf6' }}>{role}</span>
          </h1>
          <p className="text-slate-400 text-sm">Question {questionNum} • Answer thoughtfully, AI will give feedback</p>
        </div>
        <button onClick={() => { setStep('setup'); setMessages([]); setQuestionNum(0) }} className="btn-ghost flex items-center gap-1 text-xs px-3 py-2">
          <RotateCcw size={13} /> Restart
        </button>
      </div>

      {/* Chat */}
      <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-1">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}>
            {msg.role === 'ai' && (
              <div className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center mr-3 mt-1" style={{ background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)' }}>
                <Brain size={14} className="text-white" />
              </div>
            )}
            <div className="max-w-[80%]">
              <div
                className="px-4 py-3 rounded-2xl text-sm leading-relaxed"
                style={{
                  background: msg.role === 'user' ? 'linear-gradient(135deg, #0ba5ec, #0086c9)' : 'rgba(255,255,255,0.06)',
                  color: '#e2e8f0',
                  borderRadius: msg.role === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                  border: msg.role === 'ai' ? '1px solid rgba(255,255,255,0.08)' : 'none',
                }}
              >
                {msg.content}
              </div>
              {msg.score !== undefined && (
                <div className="flex items-center gap-1 mt-2 ml-1">
                  {[1,2,3,4,5].map(s => (
                    <Star key={s} size={12} fill={s <= msg.score! ? '#f59e0b' : 'none'} style={{ color: '#f59e0b' }} />
                  ))}
                  <span className="text-xs text-slate-400 ml-1">{msg.score}/5</span>
                </div>
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center mr-3" style={{ background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)' }}>
              <Brain size={14} className="text-white" />
            </div>
            <div className="px-4 py-3 rounded-2xl flex gap-1 items-center" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}>
              <span className="typing-dot" /><span className="typing-dot" /><span className="typing-dot" />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="flex gap-3">
        <textarea
          value={answer}
          onChange={e => setAnswer(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend() } }}
          placeholder="Type your answer... (Shift+Enter for new line)"
          rows={2}
          className="flex-1 px-4 py-3 rounded-xl text-slate-200 placeholder-slate-500 text-sm outline-none resize-none"
          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
          onFocus={e => e.target.style.borderColor = '#8b5cf6'}
          onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
        />
        <button
          onClick={handleSend}
          disabled={loading || !answer.trim()}
          className="w-12 h-12 self-end rounded-xl flex items-center justify-center transition-all"
          style={{ background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)', opacity: !answer.trim() ? 0.5 : 1 }}
        >
          <Send size={18} className="text-white" />
        </button>
      </div>
    </div>
  )
}
