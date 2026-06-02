'use client'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { ArrowRight, Zap, Target, Brain, Mail, Star, ChevronRight, Check, TrendingUp } from 'lucide-react'

const stats = [
  { value: '94%', label: 'ATS Pass Rate', color: '#10b981' },
  { value: '3x', label: 'Interview Calls', color: '#0ba5ec' },
  { value: '2min', label: 'Full Analysis', color: '#8b5cf6' },
  { value: 'Free', label: 'Forever Plan', color: '#f59e0b' },
]

const features = [
  {
    icon: Target,
    title: 'ATS Score Analysis',
    description: 'Get an exact ATS compatibility score with detailed breakdown of what hiring systems see in your resume.',
    color: '#0ba5ec',
    glow: 'rgba(11,165,236,0.2)',
  },
  {
    icon: TrendingUp,
    title: 'Skill Gap Detection',
    description: 'AI compares your resume against job descriptions and pinpoints exact skills you\'re missing.',
    color: '#8b5cf6',
    glow: 'rgba(139,92,246,0.2)',
  },
  {
    icon: Brain,
    title: 'AI Mock Interview',
    description: 'Practice with Gemini-powered interview questions tailored to your target role and get instant feedback.',
    color: '#06b6d4',
    glow: 'rgba(6,182,212,0.2)',
  },
  {
    icon: Mail,
    title: 'Cold Email Generator',
    description: 'Get a personalized cold email and LinkedIn message crafted for your specific recruiter and role.',
    color: '#10b981',
    glow: 'rgba(16,185,129,0.2)',
  },
]

const steps = [
  { step: '01', title: 'Upload Resume', desc: 'Drop your PDF resume — we extract and parse everything instantly.' },
  { step: '02', title: 'Paste Job Description', desc: 'Add any job description you\'re targeting. Any company, any role.' },
  { step: '03', title: 'Get AI Analysis', desc: 'Gemini AI delivers your ATS score, skill gaps, and roadmap in seconds.' },
  { step: '04', title: 'Ace the Interview', desc: 'Practice mock interviews and send perfect cold emails. Land the job.' },
]

export default function HomePage() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  return (
    <div className="min-h-screen bg-[#080d1a] overflow-hidden">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4" style={{ background: 'rgba(8,13,26,0.8)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #0ba5ec, #8b5cf6)' }}>
              <Zap size={16} className="text-white" />
            </div>
            <span className="font-display font-bold text-xl text-white" style={{ fontFamily: 'Clash Display, sans-serif' }}>
              Career<span className="gradient-text">Lens</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="btn-ghost text-sm px-4 py-2">Sign In</Link>
            <Link href="/signup" className="btn-primary text-sm px-4 py-2">Get Started Free</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6">
        {/* Background orbs */}
        <div className="absolute top-20 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-10" style={{ background: 'radial-gradient(circle, #0ba5ec, transparent)' }} />
        <div className="absolute top-40 right-1/4 w-80 h-80 rounded-full blur-3xl opacity-10" style={{ background: 'radial-gradient(circle, #8b5cf6, transparent)' }} />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(11,165,236,0.3), transparent)' }} />
        
        <div className="relative max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 text-sm font-medium" style={{ background: 'rgba(11,165,236,0.1)', border: '1px solid rgba(11,165,236,0.2)', color: '#0ba5ec' }}>
            <Zap size={14} />
            Powered by Google Gemini AI
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight" style={{ fontFamily: 'Clash Display, sans-serif' }}>
            <span className="text-white">Land your dream job</span>
            <br />
            <span className="gradient-text">with AI precision</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Upload your resume. Paste any job description. Get your ATS score, skill gaps, 
            personalized roadmap, mock interview, and cold email — all in under 2 minutes.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link href="/signup" className="btn-primary flex items-center justify-center gap-2 text-base px-8 py-4" style={{ borderRadius: '12px' }}>
              Analyze My Resume Free
              <ArrowRight size={18} />
            </Link>
            <Link href="/login" className="btn-ghost flex items-center justify-center gap-2 text-base px-8 py-4">
              Sign In
              <ChevronRight size={18} />
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {stats.map((s) => (
              <div key={s.label} className="glass-card p-5 text-center">
                <div className="text-3xl font-bold mb-1" style={{ color: s.color, fontFamily: 'Clash Display, sans-serif' }}>{s.value}</div>
                <div className="text-xs text-slate-400">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'Clash Display, sans-serif' }}>
              <span className="text-white">Everything you need to</span>
              <br />
              <span className="gradient-text">get hired faster</span>
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto">Four AI-powered tools working together to maximize your chances of landing interviews.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {features.map((f) => {
              const Icon = f.icon
              return (
                <div key={f.title} className="glass-card glass-card-hover p-8 group">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: f.glow, border: `1px solid ${f.color}33` }}>
                    <Icon size={22} style={{ color: f.color }} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3" style={{ fontFamily: 'Clash Display, sans-serif' }}>{f.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{f.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'Clash Display, sans-serif' }}>
              <span className="text-white">4 steps to your</span>{' '}
              <span className="gradient-text-amber">next offer</span>
            </h2>
          </div>

          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px" style={{ background: 'linear-gradient(180deg, #0ba5ec, #8b5cf6, transparent)' }} />
            <div className="space-y-8">
              {steps.map((s, i) => (
                <div key={s.step} className="flex gap-8 items-start pl-16 relative animate-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
                  <div className="absolute left-0 w-16 flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm z-10" style={{ background: 'linear-gradient(135deg, #0ba5ec, #8b5cf6)', color: 'white', fontFamily: 'Clash Display, sans-serif' }}>
                      {i + 1}
                    </div>
                  </div>
                  <div className="glass-card p-6 flex-1">
                    <div className="text-xs font-mono text-slate-500 mb-1">{s.step}</div>
                    <h3 className="text-lg font-bold text-white mb-2" style={{ fontFamily: 'Clash Display, sans-serif' }}>{s.title}</h3>
                    <p className="text-slate-400 text-sm">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="glass-card p-12 relative overflow-hidden">
            <div className="absolute inset-0 opacity-5" style={{ background: 'linear-gradient(135deg, #0ba5ec, #8b5cf6)' }} />
            <div className="relative">
              <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white" style={{ fontFamily: 'Clash Display, sans-serif' }}>
                Ready to get hired?
              </h2>
              <p className="text-slate-400 mb-8">Join thousands of job seekers using CareerLens AI to land their dream jobs.</p>
              <Link href="/signup" className="btn-primary inline-flex items-center gap-2 text-base px-10 py-4" style={{ borderRadius: '12px' }}>
                Start for Free — No Card Needed
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 text-center text-slate-500 text-sm" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <p>© 2024 CareerLens AI. Built with ❤️ using Next.js, Supabase & Google Gemini.</p>
      </footer>
    </div>
  )
}
