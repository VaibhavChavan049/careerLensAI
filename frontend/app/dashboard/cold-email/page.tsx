'use client'
import { useState } from 'react'
import { generateColdEmail } from '@/lib/api'
import toast from 'react-hot-toast'
import { Mail, Copy, Check, Sparkles, Linkedin } from 'lucide-react'

interface EmailResult {
  coldEmail: string
  linkedinMessage: string
  subject: string
}

export default function ColdEmailPage() {
  const [form, setForm] = useState({ resumeText: '', jobDescription: '', recruiterName: '', companyName: '' })
  const [result, setResult] = useState<EmailResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState<string | null>(null)

  const handleChange = (k: string, v: string) => setForm(prev => ({ ...prev, [k]: v }))

  const handleGenerate = async () => {
    if (!form.jobDescription.trim() || !form.companyName.trim()) {
      toast.error('Company name and job description are required')
      return
    }
    setLoading(true)
    try {
      const data = await generateColdEmail(form)
      setResult(data)
      toast.success('Email generated!')
    } catch {
      toast.error('Failed to generate. Check backend is running.')
    } finally {
      setLoading(false)
    }
  }

  const copyText = (text: string, key: string) => {
    navigator.clipboard.writeText(text)
    setCopied(key)
    toast.success('Copied to clipboard!')
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2" style={{ fontFamily: 'Clash Display, sans-serif' }}>
          Cold Email <span className="gradient-text">Generator</span>
        </h1>
        <p className="text-slate-400">Generate personalized cold emails and LinkedIn messages that get responses.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {/* Form */}
        <div className="glass-card p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Company Name *</label>
            <input value={form.companyName} onChange={e => handleChange('companyName', e.target.value)}
              placeholder="e.g. Google, Stripe, Airbnb"
              className="w-full px-4 py-3 rounded-xl text-white placeholder-slate-500 text-sm outline-none"
              style={{ background: '#1e293b', border: '1px solid rgba(255,255,255,0.08)' }}
              onFocus={e => e.target.style.borderColor = '#10b981'}
              onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Recruiter Name <span className="text-slate-500">(optional)</span></label>
            <input value={form.recruiterName} onChange={e => handleChange('recruiterName', e.target.value)}
              placeholder="e.g. Sarah Johnson"
              className="w-full px-4 py-3 rounded-xl text-white placeholder-slate-500 text-sm outline-none"
              style={{ background: '#1e293b', border: '1px solid rgba(255,255,255,0.08)' }}
              onFocus={e => e.target.style.borderColor = '#10b981'}
              onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Job Description *</label>
            <textarea value={form.jobDescription} onChange={e => handleChange('jobDescription', e.target.value)}
              placeholder="Paste the full job description..."
              rows={5}
              className="w-full px-4 py-3 rounded-xl text-slate-200 placeholder-slate-500 text-sm outline-none resize-none"
              style={{ background: '#1e293b', border: '1px solid rgba(255,255,255,0.08)' }}
              onFocus={e => e.target.style.borderColor = '#10b981'}
              onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Your Resume Text <span className="text-slate-500">(optional)</span></label>
            <textarea value={form.resumeText} onChange={e => handleChange('resumeText', e.target.value)}
              placeholder="Paste resume text for a more personalized email..."
              rows={4}
              className="w-full px-4 py-3 rounded-xl text-slate-200 placeholder-slate-500 text-sm outline-none resize-none"
              style={{ background: '#1e293b', border: '1px solid rgba(255,255,255,0.08)' }}
              onFocus={e => e.target.style.borderColor = '#10b981'}
              onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
            />
          </div>

          <button onClick={handleGenerate} disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-4 text-base font-semibold text-white rounded-xl transition-all"
            style={{ background: 'linear-gradient(135deg, #10b981, #059669)', opacity: loading ? 0.7 : 1 }}
          >
            {loading
              ? <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Generating...</>
              : <><Sparkles size={20} /> Generate Emails</>}
          </button>
        </div>

        {/* Tips */}
        <div>
          <div className="glass-card p-6 mb-4">
            <h3 className="font-bold text-white mb-4" style={{ fontFamily: 'Clash Display, sans-serif' }}>📬 Cold Email Tips</h3>
            <div className="space-y-3 text-sm text-slate-400">
              <p>• <span className="text-slate-200">Personalize every email</span> — mention specific company achievements</p>
              <p>• <span className="text-slate-200">Keep it short</span> — 150-200 words max for cold emails</p>
              <p>• <span className="text-slate-200">Clear CTA</span> — ask for a specific 15-min call</p>
              <p>• <span className="text-slate-200">Follow up</span> — send 2 follow-ups spaced 5 days apart</p>
              <p>• <span className="text-slate-200">Subject line</span> — be specific, avoid generic phrases</p>
            </div>
          </div>
          <div className="glass-card p-6">
            <h3 className="font-bold text-white mb-3" style={{ fontFamily: 'Clash Display, sans-serif' }}>📊 Response Rate Stats</h3>
            {[
              { label: 'Personalized emails', rate: 68, color: '#10b981' },
              { label: 'Generic templates', rate: 12, color: '#f43f5e' },
              { label: 'With LinkedIn follow', rate: 84, color: '#0ba5ec' },
            ].map(s => (
              <div key={s.label} className="mb-3">
                <div className="flex justify-between text-xs text-slate-400 mb-1">
                  <span>{s.label}</span><span>{s.rate}%</span>
                </div>
                <div className="h-1.5 rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
                  <div className="h-full rounded-full" style={{ width: `${s.rate}%`, background: s.color, transition: 'width 1s ease' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Results */}
      {result && (
        <div className="space-y-5 animate-slide-up">
          {/* Cold Email */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-white flex items-center gap-2" style={{ fontFamily: 'Clash Display, sans-serif' }}>
                <Mail size={18} style={{ color: '#10b981' }} /> Cold Email
                {result.subject && <span className="text-sm text-slate-400 font-normal">— Subject: {result.subject}</span>}
              </h3>
              <button onClick={() => copyText(result.coldEmail, 'email')} className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-all" style={{ background: 'rgba(16,185,129,0.1)', color: '#10b981', border: '1px solid rgba(16,185,129,0.2)' }}>
                {copied === 'email' ? <><Check size={12} /> Copied!</> : <><Copy size={12} /> Copy</>}
              </button>
            </div>
            <pre className="text-slate-300 text-sm whitespace-pre-wrap leading-relaxed font-sans">{result.coldEmail}</pre>
          </div>

          {/* LinkedIn */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-white flex items-center gap-2" style={{ fontFamily: 'Clash Display, sans-serif' }}>
                <Linkedin size={18} style={{ color: '#0ba5ec' }} /> LinkedIn Message
              </h3>
              <button onClick={() => copyText(result.linkedinMessage, 'linkedin')} className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-all" style={{ background: 'rgba(11,165,236,0.1)', color: '#0ba5ec', border: '1px solid rgba(11,165,236,0.2)' }}>
                {copied === 'linkedin' ? <><Check size={12} /> Copied!</> : <><Copy size={12} /> Copy</>}
              </button>
            </div>
            <pre className="text-slate-300 text-sm whitespace-pre-wrap leading-relaxed font-sans">{result.linkedinMessage}</pre>
          </div>
        </div>
      )}
    </div>
  )
}
