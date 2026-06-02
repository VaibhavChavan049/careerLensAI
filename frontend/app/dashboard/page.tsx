'use client'
import Link from 'next/link'
import { FileText, Brain, Mail, ArrowRight, Target, TrendingUp, Clock } from 'lucide-react'

const quickActions = [
  {
    href: '/dashboard/resume',
    icon: FileText,
    title: 'Analyze Resume',
    desc: 'Upload PDF + paste job description for ATS score & skill gaps',
    color: '#0ba5ec',
    bg: 'rgba(11,165,236,0.1)',
    border: 'rgba(11,165,236,0.2)',
  },
  {
    href: '/dashboard/interview',
    icon: Brain,
    title: 'Mock Interview',
    desc: 'Practice AI-powered interview questions for your target role',
    color: '#8b5cf6',
    bg: 'rgba(139,92,246,0.1)',
    border: 'rgba(139,92,246,0.2)',
  },
  {
    href: '/dashboard/cold-email',
    icon: Mail,
    title: 'Cold Email',
    desc: 'Generate personalized cold emails and LinkedIn messages',
    color: '#10b981',
    bg: 'rgba(16,185,129,0.1)',
    border: 'rgba(16,185,129,0.2)',
  },
]

const tips = [
  { icon: Target, text: 'Tailor your resume for each job description to boost ATS scores by 40%+' },
  { icon: TrendingUp, text: 'Use industry-specific keywords that appear in the job posting' },
  { icon: Clock, text: 'Practice mock interviews before applying — increases offer rates by 3x' },
]

export default function DashboardPage() {
  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2" style={{ fontFamily: 'Clash Display, sans-serif' }}>
          Welcome to <span className="gradient-text">CareerLens</span> 👋
        </h1>
        <p className="text-slate-400">Your AI-powered career toolkit. Start by analyzing your resume below.</p>
      </div>

      {/* Quick actions */}
      <div className="grid md:grid-cols-3 gap-5 mb-10">
        {quickActions.map((action) => {
          const Icon = action.icon
          return (
            <Link key={action.href} href={action.href} className="glass-card glass-card-hover p-6 group block">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4" style={{ background: action.bg, border: `1px solid ${action.border}` }}>
                <Icon size={20} style={{ color: action.color }} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2" style={{ fontFamily: 'Clash Display, sans-serif' }}>{action.title}</h3>
              <p className="text-slate-400 text-sm mb-4 leading-relaxed">{action.desc}</p>
              <div className="flex items-center gap-1 text-sm font-medium" style={{ color: action.color }}>
                Get Started <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          )
        })}
      </div>

      {/* Pro tips */}
      <div className="glass-card p-6">
        <h2 className="text-lg font-bold text-white mb-5" style={{ fontFamily: 'Clash Display, sans-serif' }}>
          💡 Pro Tips to Get Hired Faster
        </h2>
        <div className="space-y-4">
          {tips.map((tip, i) => {
            const Icon = tip.icon
            return (
              <div key={i} className="flex items-start gap-4 p-4 rounded-xl" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(11,165,236,0.1)' }}>
                  <Icon size={15} style={{ color: '#0ba5ec' }} />
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">{tip.text}</p>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
