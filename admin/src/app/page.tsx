'use client'

import { useCallback, useEffect, useState, type FormEvent } from 'react'
import {
  ChevronDown,
  ChevronUp,
  Database,
  Download,
  ExternalLink,
  Filter,
  Globe,
  Lock,
  LogOut,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  RefreshCw,
  RotateCcw,
  Search,
  Sparkles,
  Trash2,
  TrendingUp,
  X,
} from 'lucide-react'

interface ChatSummary {
  clientNeed: string
  finalResult: string
  recommendedService: string
  leadIntent: 'High' | 'Medium' | 'Low'
  language: string
  city?: string
}

interface ChatSessionItem {
  _id: string
  sessionId: string
  status: string
  summary: ChatSummary
  messages: Array<{ role: 'user' | 'assistant'; text: string }>
  updatedAt: string
}

type EnquiryStatus = 'New' | 'Contacted' | 'In Progress' | 'Closed'

interface EnquiryItem {
  _id: string
  name: string
  email: string
  phone?: string
  website?: string
  city: string
  serviceType: string
  message: string
  source: 'chatbot' | 'contact-form'
  status?: EnquiryStatus
  createdAt: string
}

interface RankItem {
  _id: string
  keyword: string
  rankedUrl: string
  pagePath: string
  pageTitle: string
  position: number | null
  snippet: string
  checkedAt: string
}

interface OverviewPayload {
  dbConnected: boolean
  googleConfigured: boolean
  domain: string
  sessions: ChatSessionItem[]
  enquiries: EnquiryItem[]
  ranks: RankItem[]
}

export default function AdminPage() {
  const [authState, setAuthState] = useState<'checking' | 'unauthenticated' | 'authenticated'>('checking')
  const [username, setUsername] = useState('admin')
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [loggingIn, setLoggingIn] = useState(false)

  const [data, setData] = useState<OverviewPayload | null>(null)
  const [activeTab, setActiveTab] = useState<'chats' | 'enquiries' | 'ranks'>('chats')
  const [expandedSession, setExpandedSession] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [intentFilter, setIntentFilter] = useState<'All' | 'High' | 'Medium' | 'Low'>('All')
  const [enquiryStatusFilter, setEnquiryStatusFilter] = useState<'All' | EnquiryStatus>('All')
  const [enquiryServiceFilter, setEnquiryServiceFilter] = useState<string>('All')
  const [enquirySourceFilter, setEnquirySourceFilter] = useState<'All' | 'contact-form' | 'chatbot'>('All')
  const [enquiryDateFilter, setEnquiryDateFilter] = useState<'all' | 'today' | '7d' | '30d'>('all')
  const [enquirySort, setEnquirySort] = useState<'newest' | 'oldest'>('newest')
  const [updatingEnquiryId, setUpdatingEnquiryId] = useState<string | null>(null)
  const [customKeyword, setCustomKeyword] = useState('')
  const [checkingRanks, setCheckingRanks] = useState(false)
  const [rankError, setRankError] = useState('')

  const loadOverview = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/overview', { cache: 'no-store' })
      if (res.status === 401 || res.status === 403) {
        setAuthState('unauthenticated')
        return
      }
      if (!res.ok) return
      const json = (await res.json()) as OverviewPayload
      setData(json)
      setAuthState('authenticated')
    } catch {
      setAuthState('unauthenticated')
    }
  }, [])

  useEffect(() => {
    loadOverview()
  }, [loadOverview])

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault()
    setLoginError('')
    setLoggingIn(true)
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      })
      const json = (await res.json()) as { ok?: boolean; error?: string }
      if (!res.ok || !json.ok) {
        setLoginError(json.error || 'Invalid credentials.')
        return
      }
      setPassword('')
      await loadOverview()
    } catch {
      setLoginError('Cannot connect to backend server.')
    } finally {
      setLoggingIn(false)
    }
  }

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    setData(null)
    setAuthState('unauthenticated')
  }

  const handleCheckRanks = async () => {
    setCheckingRanks(true)
    setRankError('')
    try {
      const keywords = customKeyword.trim()
        ? customKeyword
            .split(',')
            .map((k) => k.trim())
            .filter(Boolean)
        : undefined
      const res = await fetch('/api/admin/ranks/check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ keywords }),
      })
      const json = (await res.json()) as { ok?: boolean; error?: string }
      if (!res.ok || !json.ok) {
        setRankError(json.error || 'Failed to check Google rankings.')
        return
      }
      setCustomKeyword('')
      await loadOverview()
    } catch {
      setRankError('Network error while checking Google rankings.')
    } finally {
      setCheckingRanks(false)
    }
  }

  const handleDelete = async (type: 'session' | 'enquiry', id: string) => {
    await fetch('/api/admin/delete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, id }),
    })
    await loadOverview()
  }

  const handleUpdateEnquiryStatus = async (id: string, status: EnquiryStatus) => {
    setUpdatingEnquiryId(id)
    try {
      const res = await fetch('/api/admin/enquiries/status', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status }),
      })
      if (res.ok) {
        setData((prev) =>
          prev
            ? {
                ...prev,
                enquiries: prev.enquiries.map((item) =>
                  item._id === id ? { ...item, status } : item
                ),
              }
            : prev
        )
      }
    } finally {
      setUpdatingEnquiryId(null)
    }
  }

  if (authState === 'checking') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#060912] text-sm font-medium text-white/75">
        Verifying private admin session...
      </div>
    )
  }

  if (authState === 'unauthenticated') {
    return (
      <main
        className="flex min-h-screen items-center justify-center px-4 text-white"
        style={{
          background: `
            radial-gradient(ellipse 65% 45% at 50% 15%, rgba(145, 198, 58, 0.14), transparent 70%),
            linear-gradient(180deg, #090E1A 0%, #05070E 100%)
          `,
        }}
      >
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md rounded-[28px] border border-white/12 bg-white/[0.04] p-8 shadow-[0_30px_80px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:p-10"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#91C63A] text-[#0F2230]">
              <Lock className="h-5 w-5" />
            </span>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white">
                RP Web Expert Admin
              </h1>
              <p className="text-xs text-white/55">Private Growth &amp; SEO Console</p>
            </div>
          </div>

          <div className="mt-7 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-white/75">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-sm text-white outline-none transition-colors focus:border-[#91C63A]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-white/75">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-sm text-white outline-none transition-colors focus:border-[#91C63A]"
              />
            </div>
          </div>

          {loginError && (
            <p className="mt-4 rounded-xl border border-red-400/20 bg-red-500/15 px-3.5 py-2 text-xs text-red-200">
              {loginError}
            </p>
          )}

          <button
            type="submit"
            disabled={loggingIn}
            className="mt-6 w-full rounded-full bg-[#91C63A] py-3 text-sm font-extrabold text-[#0F2230] shadow-[0_10px_28px_rgba(145,198,58,0.28)] transition-transform hover:-translate-y-0.5 disabled:opacity-60"
          >
            {loggingIn ? 'Signing in...' : 'Sign In to Dashboard'}
          </button>
        </form>
      </main>
    )
  }

  const sessions = data?.sessions ?? []
  const enquiries = data?.enquiries ?? []
  const ranks = data?.ranks ?? []
  const highIntentCount = sessions.filter((s) => s.summary?.leadIntent === 'High').length
  const rankedCount = ranks.filter((r) => r.position !== null).length

  const q = searchQuery.trim().toLowerCase()
  const filteredSessions = sessions.filter((s) => {
    const intentOk = intentFilter === 'All' || s.summary?.leadIntent === intentFilter
    if (!intentOk) return false
    if (!q) return true
    return (
      s.summary?.clientNeed?.toLowerCase().includes(q) ||
      s.summary?.finalResult?.toLowerCase().includes(q) ||
      s.summary?.recommendedService?.toLowerCase().includes(q) ||
      s.summary?.city?.toLowerCase().includes(q)
    )
  })

  const serviceOptions = Array.from(
    new Set(enquiries.map((e) => e.serviceType).filter(Boolean))
  ).sort((a, b) => a.localeCompare(b))

  const nowMs = Date.now()
  const filteredEnquiries = enquiries
    .filter((e) => {
      const currentStatus: EnquiryStatus = e.status || 'New'
      if (enquiryStatusFilter !== 'All' && currentStatus !== enquiryStatusFilter) return false
      if (enquiryServiceFilter !== 'All' && e.serviceType !== enquiryServiceFilter) return false
      if (enquirySourceFilter !== 'All' && e.source !== enquirySourceFilter) return false

      if (enquiryDateFilter !== 'all') {
        const createdMs = new Date(e.createdAt).getTime()
        const diffDays = (nowMs - createdMs) / (1000 * 60 * 60 * 24)
        if (enquiryDateFilter === 'today' && diffDays > 1) return false
        if (enquiryDateFilter === '7d' && diffDays > 7) return false
        if (enquiryDateFilter === '30d' && diffDays > 30) return false
      }

      if (!q) return true
      return (
        e.name.toLowerCase().includes(q) ||
        e.email.toLowerCase().includes(q) ||
        (e.phone || '').toLowerCase().includes(q) ||
        (e.website || '').toLowerCase().includes(q) ||
        e.city.toLowerCase().includes(q) ||
        e.serviceType.toLowerCase().includes(q) ||
        (e.message || '').toLowerCase().includes(q) ||
        e.source.toLowerCase().includes(q) ||
        currentStatus.toLowerCase().includes(q)
      )
    })
    .sort((a, b) => {
      const tA = new Date(a.createdAt).getTime()
      const tB = new Date(b.createdAt).getTime()
      return enquirySort === 'newest' ? tB - tA : tA - tB
    })

  const hasActiveEnquiryFilters =
    Boolean(q) ||
    enquiryStatusFilter !== 'All' ||
    enquiryServiceFilter !== 'All' ||
    enquirySourceFilter !== 'All' ||
    enquiryDateFilter !== 'all' ||
    enquirySort !== 'newest'

  const resetEnquiryFilters = () => {
    setSearchQuery('')
    setEnquiryStatusFilter('All')
    setEnquiryServiceFilter('All')
    setEnquirySourceFilter('All')
    setEnquiryDateFilter('all')
    setEnquirySort('newest')
  }

  const handleExportEnquiriesCsv = () => {
    const escapeCsv = (val: string) => `"${val.replace(/"/g, '""')}"`
    const headers = [
      'Name',
      'Email',
      'Phone',
      'Website',
      'City',
      'Service Type',
      'Status',
      'Source',
      'Message',
      'Submitted At',
    ]
    const rows = filteredEnquiries.map((e) => [
      e.name,
      e.email,
      e.phone || '',
      e.website || '',
      e.city,
      e.serviceType,
      e.status || 'New',
      e.source,
      e.message || '',
      new Date(e.createdAt).toISOString(),
    ])
    const csv = [headers, ...rows].map((row) => row.map(escapeCsv).join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `lead-enquiries-${new Date().toISOString().slice(0, 10)}.csv`
    link.click()
    URL.revokeObjectURL(url)
  }

  const navItems = [
    { id: 'chats', label: 'Chatbot Client Needs', count: sessions.length, icon: MessageSquare },
    { id: 'enquiries', label: 'Lead Enquiries', count: enquiries.length, icon: Mail },
    { id: 'ranks', label: 'Google Rankings', count: rankedCount, icon: TrendingUp },
  ] as const

  return (
    <div className="flex min-h-screen bg-[#F5F7FA] text-[#0F2230]">
      {/* Desktop Left Sidebar */}
      <aside className="hidden w-68 shrink-0 flex-col justify-between border-r border-[#1A3548]/10 bg-[#0B1220] p-6 text-white lg:flex">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#91C63A] text-sm font-extrabold text-[#0F2230]">
              RP
            </span>
            <div>
              <p className="text-sm font-bold tracking-tight text-white">RP Web Expert</p>
              <p className="text-[11px] text-white/50">Private Admin Console</p>
            </div>
          </div>

          <nav className="mt-8 space-y-1.5" aria-label="Admin Navigation">
            {navItems.map((item) => {
              const Icon = item.icon
              const active = activeTab === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold transition-all ${
                    active
                      ? 'bg-[#91C63A] text-[#0F2230] shadow-sm'
                      : 'text-white/70 hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      active ? 'bg-[#0F2230]/15 text-[#0F2230]' : 'bg-white/10 text-white/70'
                    }`}
                  >
                    {item.count}
                  </span>
                </button>
              )
            })}
          </nav>
        </div>

        {/* Bottom Status & Logout */}
        <div className="space-y-3 border-t border-white/10 pt-5">
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3 text-[11px]">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-white/70">
                <Database className="h-3.5 w-3.5 text-[#91C63A]" />
                MongoDB
              </span>
              <span className={data?.dbConnected ? 'font-bold text-[#91C63A]' : 'font-bold text-amber-300'}>
                {data?.dbConnected ? 'Connected' : 'Offline'}
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-white/70">
                <Globe className="h-3.5 w-3.5 text-sky-400" />
                Google API
              </span>
              <span className={data?.googleConfigured ? 'font-bold text-[#91C63A]' : 'text-white/45'}>
                {data?.googleConfigured ? 'Ready' : 'Not Set'}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.05] py-2.5 text-xs font-semibold text-white/85 transition-colors hover:bg-white/10"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Header */}
        <header className="sticky top-0 z-20 border-b border-[#1A3548]/10 bg-white/90 px-4 py-3.5 backdrop-blur-xl sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold tracking-tight text-[#0F2230] sm:text-xl">
                {activeTab === 'chats' && 'Chatbot Client Needs & Outcomes'}
                {activeTab === 'enquiries' && 'Lead Enquiries'}
                {activeTab === 'ranks' && 'Google Page Rankings'}
              </h2>
              <p className="text-xs text-[#1A3548]/60">
                {data?.domain || 'ranupatelwebexpert.com'} • Real-time private insights
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              {activeTab !== 'ranks' && (
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#1A3548]/45" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search name, email, city, service..."
                    className="w-48 rounded-full border border-[#1A3548]/15 bg-[#F7F9FA] py-1.5 pl-8 pr-8 text-xs text-[#0F2230] outline-none focus:border-[#91C63A] sm:w-64"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-[#1A3548]/50 hover:bg-[#1A3548]/10 hover:text-[#0F2230]"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  )}
                </div>
              )}

              <button
                type="button"
                onClick={loadOverview}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#1A3548]/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0F2230] hover:bg-[#F1F1F1]"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Refresh</span>
              </button>

              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0F2230] px-3.5 py-1.5 text-xs font-semibold text-white lg:hidden"
              >
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Mobile Tab Bar */}
          <div className="mt-3 flex gap-2 overflow-x-auto lg:hidden">
            {navItems.map((item) => {
              const Icon = item.icon
              const active = activeTab === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold ${
                    active ? 'bg-[#0F2230] text-white' : 'bg-[#F1F1F1] text-[#1A3548]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{item.label}</span>
                </button>
              )
            })}
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-7 sm:px-8">
          {/* KPI Summary Strip */}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <div className="rounded-2xl border border-[#1A3548]/10 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#1A3548]/60">Chat Sessions</span>
                <MessageSquare className="h-4 w-4 text-[#1A3548]/45" />
              </div>
              <p className="mt-2.5 text-3xl font-bold text-[#0F2230]">{sessions.length}</p>
            </div>

            <div className="rounded-2xl border border-[#1A3548]/10 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#1A3548]/60">High-Intent Leads</span>
                <Sparkles className="h-4 w-4 text-[#91C63A]" />
              </div>
              <p className="mt-2.5 text-3xl font-bold text-[#6B9922]">{highIntentCount}</p>
            </div>

            <div className="rounded-2xl border border-[#1A3548]/10 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#1A3548]/60">Direct Enquiries</span>
                <Mail className="h-4 w-4 text-[#1A3548]/45" />
              </div>
              <p className="mt-2.5 text-3xl font-bold text-[#0F2230]">{enquiries.length}</p>
            </div>

            <div className="rounded-2xl border border-[#1A3548]/10 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#1A3548]/60">Ranked Keywords</span>
                <TrendingUp className="h-4 w-4 text-[#6B9922]" />
              </div>
              <p className="mt-2.5 text-3xl font-bold text-[#0F2230]">
                {rankedCount}{' '}
                <span className="text-sm font-medium text-[#1A3548]/45">/ {ranks.length}</span>
              </p>
            </div>
          </div>

          {/* Tab 1: Chatbot Client Needs */}
          {activeTab === 'chats' && (
            <div className="mt-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                {(['All', 'High', 'Medium', 'Low'] as const).map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setIntentFilter(level)}
                    className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-colors ${
                      intentFilter === level
                        ? 'bg-[#0F2230] text-white'
                        : 'border border-[#1A3548]/12 bg-white text-[#1A3548]/75 hover:bg-[#EEF2F5]'
                    }`}
                  >
                    {level === 'All' ? 'All Intent' : `${level} Intent`}
                  </button>
                ))}
              </div>

              {filteredSessions.length === 0 ? (
                <div className="rounded-2xl border border-[#1A3548]/10 bg-white p-12 text-center text-sm text-[#1A3548]/60">
                  No matching chatbot sessions yet. Conversations on the website automatically appear here with the exact client need and final result.
                </div>
              ) : (
                filteredSessions.map((s) => {
                  const isOpen = expandedSession === s._id
                  return (
                    <div
                      key={s._id}
                      className="rounded-2xl border border-[#1A3548]/10 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="flex-1 space-y-3">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                                s.summary?.leadIntent === 'High'
                                  ? 'bg-[#91C63A]/25 text-[#0F2230]'
                                  : s.summary?.leadIntent === 'Medium'
                                    ? 'bg-sky-50 text-sky-800'
                                    : 'bg-gray-100 text-gray-700'
                              }`}
                            >
                              {s.summary?.leadIntent || 'Medium'} Intent
                            </span>
                            <span className="rounded-full bg-[#0F2230] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                              {s.summary?.recommendedService}
                            </span>
                            <span className="text-[11px] font-medium text-[#1A3548]/60">
                              {s.summary?.language} {s.summary?.city ? `• ${s.summary.city}` : ''}
                            </span>
                            <span className="text-[11px] text-[#1A3548]/45">
                              • {new Date(s.updatedAt).toLocaleString()}
                            </span>
                          </div>

                          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                            <div className="rounded-xl bg-[#F7F9FA] p-3.5">
                              <p className="text-[10px] font-bold uppercase tracking-wider text-[#1A3548]/55">
                                Exact Client Need
                              </p>
                              <p className="mt-1 text-xs font-semibold leading-relaxed text-[#0F2230] sm:text-sm">
                                {s.summary?.clientNeed}
                              </p>
                            </div>
                            <div className="rounded-xl bg-[#91C63A]/10 p-3.5">
                              <p className="text-[10px] font-bold uppercase tracking-wider text-[#4A6E14]">
                                Final Result / Outcome
                              </p>
                              <p className="mt-1 text-xs leading-relaxed text-[#0F2230] sm:text-sm">
                                {s.summary?.finalResult}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setExpandedSession(isOpen ? null : s._id)}
                            className="inline-flex items-center gap-1 rounded-full border border-[#1A3548]/15 px-3 py-1.5 text-xs font-semibold text-[#0F2230] hover:bg-[#F7F9FA]"
                          >
                            <span>{isOpen ? 'Hide' : `Chat (${s.messages.length})`}</span>
                            {isOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete('session', s._id)}
                            aria-label="Delete session"
                            className="rounded-full p-2 text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>

                      {isOpen && (
                        <div className="mt-4 space-y-2 border-t border-[#1A3548]/10 pt-4">
                          {s.messages.map((m, idx) => (
                            <div
                              key={idx}
                              className={`rounded-xl px-3.5 py-2 text-xs ${
                                m.role === 'user'
                                  ? 'bg-[#0F2230] text-white'
                                  : 'bg-[#F4F7F9] text-[#0F2230]'
                              }`}
                            >
                              <strong className="mr-1.5 uppercase opacity-70">
                                {m.role === 'user' ? 'Client:' : 'AI:'}
                              </strong>
                              {m.text}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )
                })
              )}
            </div>
          )}

          {/* Tab 2: Enquiries */}
          {activeTab === 'enquiries' && (
            <div className="mt-7 space-y-5">
              {/* Filter & Search Management Bar */}
              <div className="space-y-4 rounded-2xl border border-[#1A3548]/10 bg-white p-5 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    {(['All', 'New', 'Contacted', 'In Progress', 'Closed'] as const).map((status) => {
                      const count =
                        status === 'All'
                          ? enquiries.length
                          : enquiries.filter((item) => (item.status || 'New') === status).length
                      const active = enquiryStatusFilter === status
                      return (
                        <button
                          key={status}
                          type="button"
                          onClick={() => setEnquiryStatusFilter(status)}
                          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                            active
                              ? 'bg-[#0F2230] text-white'
                              : 'border border-[#1A3548]/12 bg-[#F7F9FA] text-[#1A3548]/80 hover:bg-[#EEF2F5]'
                          }`}
                        >
                          <span>{status === 'All' ? 'All Leads' : status}</span>
                          <span
                            className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                              active ? 'bg-white/15 text-white' : 'bg-white text-[#1A3548]/70'
                            }`}
                          >
                            {count}
                          </span>
                        </button>
                      )
                    })}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {hasActiveEnquiryFilters && (
                      <button
                        type="button"
                        onClick={resetEnquiryFilters}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#1A3548]/15 px-3 py-1.5 text-xs font-semibold text-[#1A3548]/75 hover:bg-[#F7F9FA]"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>Reset</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={handleExportEnquiriesCsv}
                      disabled={filteredEnquiries.length === 0}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#91C63A] px-3.5 py-1.5 text-xs font-bold text-[#0F2230] shadow-sm transition-transform hover:-translate-y-0.5 disabled:opacity-50"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Export CSV</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 border-t border-[#1A3548]/10 pt-4 sm:grid-cols-2 lg:grid-cols-5">
                  <div className="relative lg:col-span-2">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#1A3548]/45" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search name, email, phone, website, city, message..."
                      className="w-full rounded-xl border border-[#1A3548]/15 bg-[#F7F9FA] py-2 pl-8 pr-8 text-xs text-[#0F2230] outline-none focus:border-[#91C63A] focus:bg-white"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Clear search"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-[#1A3548]/50 hover:bg-[#1A3548]/10"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    )}
                  </div>

                  <div className="relative">
                    <Filter className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#1A3548]/45" />
                    <select
                      aria-label="Filter by service type"
                      value={enquiryServiceFilter}
                      onChange={(e) => setEnquiryServiceFilter(e.target.value)}
                      className="w-full rounded-xl border border-[#1A3548]/15 bg-[#F7F9FA] py-2 pl-8 pr-3 text-xs font-medium text-[#0F2230] outline-none focus:border-[#91C63A] focus:bg-white"
                    >
                      <option value="All">All Services</option>
                      {serviceOptions.map((srv) => (
                        <option key={srv} value={srv}>
                          {srv}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <select
                      aria-label="Filter by source"
                      value={enquirySourceFilter}
                      onChange={(e) =>
                        setEnquirySourceFilter(e.target.value as 'All' | 'contact-form' | 'chatbot')
                      }
                      className="w-full rounded-xl border border-[#1A3548]/15 bg-[#F7F9FA] px-3 py-2 text-xs font-medium text-[#0F2230] outline-none focus:border-[#91C63A] focus:bg-white"
                    >
                      <option value="All">All Sources</option>
                      <option value="contact-form">Contact Form</option>
                      <option value="chatbot">AI Chatbot</option>
                    </select>
                  </div>

                  <div className="flex gap-2">
                    <select
                      aria-label="Filter by date range"
                      value={enquiryDateFilter}
                      onChange={(e) =>
                        setEnquiryDateFilter(e.target.value as 'all' | 'today' | '7d' | '30d')
                      }
                      className="w-full rounded-xl border border-[#1A3548]/15 bg-[#F7F9FA] px-3 py-2 text-xs font-medium text-[#0F2230] outline-none focus:border-[#91C63A] focus:bg-white"
                    >
                      <option value="all">All Time</option>
                      <option value="today">Last 24h</option>
                      <option value="7d">Last 7 Days</option>
                      <option value="30d">Last 30 Days</option>
                    </select>
                    <select
                      aria-label="Sort enquiries"
                      value={enquirySort}
                      onChange={(e) => setEnquirySort(e.target.value as 'newest' | 'oldest')}
                      className="w-full rounded-xl border border-[#1A3548]/15 bg-[#F7F9FA] px-3 py-2 text-xs font-medium text-[#0F2230] outline-none focus:border-[#91C63A] focus:bg-white"
                    >
                      <option value="newest">Newest</option>
                      <option value="oldest">Oldest</option>
                    </select>
                  </div>
                </div>

                <p className="text-[11px] font-medium text-[#1A3548]/55">
                  Showing <strong className="text-[#0F2230]">{filteredEnquiries.length}</strong> of{' '}
                  <strong className="text-[#0F2230]">{enquiries.length}</strong> enquiries
                </p>
              </div>

              {/* Enquiry Cards Grid */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {filteredEnquiries.length === 0 ? (
                  <div className="col-span-full rounded-2xl border border-[#1A3548]/10 bg-white p-12 text-center text-sm text-[#1A3548]/60">
                    {enquiries.length === 0
                      ? 'No enquiries submitted yet. Submissions from the website contact form will appear here.'
                      : 'No enquiries match your current search or filters.'}
                  </div>
                ) : (
                  filteredEnquiries.map((e) => {
                    const currentStatus: EnquiryStatus = e.status || 'New'
                    const websiteHref = e.website
                      ? e.website.startsWith('http://') || e.website.startsWith('https://')
                        ? e.website
                        : `https://${e.website}`
                      : ''
                    return (
                      <div
                        key={e._id}
                        className="flex flex-col justify-between rounded-2xl border border-[#1A3548]/10 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
                      >
                        <div>
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="rounded-full bg-[#91C63A]/20 px-2.5 py-0.5 text-[11px] font-bold text-[#0F2230]">
                                {e.serviceType}
                              </span>
                              <span className="rounded-full bg-[#EEF2F5] px-2.5 py-0.5 text-[11px] font-semibold text-[#1A3548]/75">
                                {e.source === 'chatbot' ? 'AI Chatbot' : 'Contact Form'}
                              </span>
                            </div>

                            <div className="flex items-center gap-1.5">
                              <select
                                aria-label={`Status for ${e.name}`}
                                value={currentStatus}
                                disabled={updatingEnquiryId === e._id}
                                onChange={(ev) =>
                                  handleUpdateEnquiryStatus(e._id, ev.target.value as EnquiryStatus)
                                }
                                className={`rounded-full border px-2.5 py-1 text-[11px] font-bold outline-none ${
                                  currentStatus === 'New'
                                    ? 'border-sky-200 bg-sky-50 text-sky-800'
                                    : currentStatus === 'Contacted'
                                      ? 'border-amber-200 bg-amber-50 text-amber-800'
                                      : currentStatus === 'In Progress'
                                        ? 'border-[#91C63A]/40 bg-[#91C63A]/20 text-[#0F2230]'
                                        : 'border-gray-200 bg-gray-100 text-gray-700'
                                }`}
                              >
                                <option value="New">New</option>
                                <option value="Contacted">Contacted</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Closed">Closed</option>
                              </select>
                              <button
                                type="button"
                                onClick={() => handleDelete('enquiry', e._id)}
                                aria-label="Delete enquiry"
                                className="rounded-full p-1.5 text-red-600 hover:bg-red-50"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </div>

                          <h3 className="mt-3 text-base font-bold text-[#0F2230]">{e.name}</h3>

                          <div className="mt-2.5 space-y-1.5 text-xs text-[#1A3548]/80">
                            <p className="flex items-center gap-2">
                              <Mail className="h-3.5 w-3.5 shrink-0 text-[#1A3548]/45" />
                              <a href={`mailto:${e.email}`} className="font-medium underline hover:text-[#6B9922]">
                                {e.email}
                              </a>
                            </p>
                            {e.phone && (
                              <p className="flex items-center gap-2">
                                <Phone className="h-3.5 w-3.5 shrink-0 text-[#1A3548]/45" />
                                <a href={`tel:${e.phone}`} className="font-medium hover:text-[#6B9922]">
                                  {e.phone}
                                </a>
                              </p>
                            )}
                            <p className="flex items-center gap-2">
                              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#1A3548]/45" />
                              <span>{e.city}</span>
                            </p>
                            {websiteHref && (
                              <p className="flex items-center gap-2">
                                <Globe className="h-3.5 w-3.5 shrink-0 text-[#1A3548]/45" />
                                <a
                                  href={websiteHref}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 truncate font-medium text-[#1A3548] underline hover:text-[#6B9922]"
                                >
                                  <span className="truncate">{e.website}</span>
                                  <ExternalLink className="h-3 w-3 shrink-0" />
                                </a>
                              </p>
                            )}
                          </div>

                          {e.message && (
                            <p className="mt-3.5 whitespace-pre-line rounded-xl bg-[#F7F9FA] p-3.5 text-xs leading-relaxed text-[#1A3548]/85">
                              {e.message}
                            </p>
                          )}
                        </div>

                        <p className="mt-4 border-t border-[#1A3548]/10 pt-3 text-[11px] font-medium text-[#1A3548]/50">
                          Submitted {new Date(e.createdAt).toLocaleString()}
                        </p>
                      </div>
                    )
                  })
                )}
              </div>
            </div>
          )}

          {/* Tab 3: Google Page Rankings */}
          {activeTab === 'ranks' && (
            <div className="mt-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#1A3548]/10 bg-white p-6 shadow-sm">
                <div className="max-w-lg">
                  <h3 className="flex items-center gap-2 text-base font-bold text-[#0F2230]">
                    <Globe className="h-4 w-4 text-[#6B9922]" />
                    <span>Live Google Page Rank Tracker ({data?.domain})</span>
                  </h3>
                  <p className="mt-1 text-xs text-[#1A3548]/65">
                    Checks live Google Search results to identify which page on your domain ranks and its exact position.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    value={customKeyword}
                    onChange={(e) => setCustomKeyword(e.target.value)}
                    placeholder="Custom keywords (comma-separated)..."
                    className="w-64 rounded-full border border-[#1A3548]/15 bg-[#F7F9FA] px-4 py-2 text-xs text-[#0F2230] outline-none focus:border-[#91C63A]"
                  />
                  <button
                    type="button"
                    onClick={handleCheckRanks}
                    disabled={checkingRanks}
                    className="inline-flex items-center gap-2 rounded-full bg-[#91C63A] px-5 py-2 text-xs font-extrabold text-[#0F2230] shadow-sm transition-transform hover:-translate-y-0.5 disabled:opacity-60"
                  >
                    <Search className="h-3.5 w-3.5" />
                    <span>{checkingRanks ? 'Checking Google...' : 'Run Live Rank Check'}</span>
                  </button>
                </div>
              </div>

              {rankError && (
                <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
                  {rankError}
                </div>
              )}

              <div className="overflow-hidden rounded-2xl border border-[#1A3548]/10 bg-white shadow-sm">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="border-b border-[#1A3548]/10 bg-[#F7F9FA] text-[11px] uppercase tracking-wider text-[#1A3548]/60">
                    <tr>
                      <th className="px-5 py-3.5">Keyword</th>
                      <th className="px-5 py-3.5">Google Rank</th>
                      <th className="px-5 py-3.5">Ranking Page</th>
                      <th className="px-5 py-3.5">Last Checked</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1A3548]/10">
                    {ranks.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="px-5 py-10 text-center text-xs text-[#1A3548]/60">
                          No Google rank checks run yet. Click &ldquo;Run Live Rank Check&rdquo; above.
                        </td>
                      </tr>
                    ) : (
                      ranks.map((r) => (
                        <tr key={r._id} className="hover:bg-[#F7F9FA]/70">
                          <td className="px-5 py-4 font-semibold text-[#0F2230]">{r.keyword}</td>
                          <td className="px-5 py-4">
                            {r.position !== null ? (
                              <span className="rounded-full bg-[#91C63A]/25 px-3 py-1 text-xs font-bold text-[#0F2230]">
                                #{r.position}
                              </span>
                            ) : (
                              <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
                                Not in Top 20
                              </span>
                            )}
                          </td>
                          <td className="px-5 py-4">
                            {r.rankedUrl ? (
                              <a
                                href={r.rankedUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-medium text-[#1A3548] underline hover:text-[#6B9922]"
                              >
                                <span>{r.pagePath}</span>
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            ) : (
                              <span className="text-[#1A3548]/50">{r.pagePath}</span>
                            )}
                          </td>
                          <td className="px-5 py-4 text-xs text-[#1A3548]/60">
                            {new Date(r.checkedAt).toLocaleString()}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
