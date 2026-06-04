import { useState } from 'react'
import axios from 'axios'
import './InputForm.css'

const PROJECT_TYPES = [
  { value: 'web', label: 'Web App', icon: '🌐' },
  { value: 'mobile', label: 'Mobile App', icon: '📱' },
  { value: 'ai_ml', label: 'AI / ML', icon: '🤖' },
  { value: 'devops', label: 'DevOps / Infra', icon: '⚙️' },
  { value: 'extension', label: 'Browser Extension', icon: '🧩' },
]

const TEAM_SIZES = [
  { value: 'solo', label: 'Solo', sub: 'Just me' },
  { value: 'small', label: 'Small', sub: '2–5 people' },
  { value: 'large', label: 'Large', sub: '6+ people' },
]

const BUDGETS = [
  { value: 'free', label: 'Free', sub: 'Zero spend' },
  { value: 'startup', label: 'Startup', sub: '$10–200/mo' },
  { value: 'funded', label: 'Funded', sub: '$200+/mo' },
]

const TIMELINES = [
  { value: 'weekend', label: 'Weekend', sub: '1–3 days' },
  { value: 'month', label: 'Month', sub: '2–4 weeks' },
  { value: 'sixmonths', label: '6 Months', sub: 'Long term' },
]

const PRIORITIES = [
  { value: 'speed', label: '⚡ Ship Fast' },
  { value: 'scalability', label: '📈 Scalability' },
  { value: 'cost', label: '💰 Low Cost' },
  { value: 'simplicity', label: '🧘 Simplicity' },
  { value: 'performance', label: '🏎️ Performance' },
  { value: 'security', label: '🔒 Security' },
]

const LOADING_MESSAGES = [
  "Consulting the architecture gods...",
  "Weighing tradeoffs like a senior engineer...",
  "Calculating your hosting bill...",
  "Checking if you really need Kubernetes...",
  "Asking Redis if it wants to be involved...",
  "Telling your frontend it needs TypeScript...",
]

export default function InputForm({ onResult }) {
  const [form, setForm] = useState({
    description: '',
    project_type: '',
    team_size: '',
    budget: '',
    timeline: '',
    priorities: [],
  })
  const [loading, setLoading] = useState(false)
  const [loadingMsg, setLoadingMsg] = useState('')
  const [error, setError] = useState('')

  const togglePriority = (val) => {
    setForm(f => ({
      ...f,
      priorities: f.priorities.includes(val)
        ? f.priorities.filter(p => p !== val)
        : [...f.priorities, val]
    }))
  }

  const isValid = form.description.trim().length > 20
    && form.project_type
    && form.team_size
    && form.budget
    && form.timeline
    && form.priorities.length > 0

  const handleSubmit = async () => {
    if (!isValid) return
    setLoading(true)
    setError('')

    let msgIdx = 0
    setLoadingMsg(LOADING_MESSAGES[0])
    const interval = setInterval(() => {
      msgIdx = (msgIdx + 1) % LOADING_MESSAGES.length
      setLoadingMsg(LOADING_MESSAGES[msgIdx])
    }, 2000)

    try {
      const { data } = await axios.post('/api/analyze', form)
      onResult(data, form)
    } catch (e) {
      setError(e.response?.data?.detail || 'Something went wrong. Check your API key and backend.')
    } finally {
      clearInterval(interval)
      setLoading(false)
    }
  }

  return (
    <div className="form-page">
      <div className="form-bg">
        <div className="grid-overlay" />
        <div className="glow glow-1" />
        <div className="glow glow-2" />
      </div>

      <div className="form-container">
        <header className="form-header">
          <div className="logo">
            <span className="logo-bracket mono">[</span>
            StackSense
            <span className="logo-bracket mono">]</span>
          </div>
          <p className="tagline">Describe your idea. Get your perfect tech stack.</p>
          <div className="header-line" />
        </header>

        <div className="form-body">
          {/* Description */}
          <div className="field">
            <label className="field-label">
              What are you building?
              <span className="field-required">*</span>
            </label>
            <textarea
              className="field-textarea"
              placeholder="e.g. A SaaS platform where freelancers can manage clients, invoices, and time tracking. Needs real-time notifications and PDF export..."
              value={form.description}
              onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
              rows={4}
            />
            <div className="char-count mono">{form.description.length} chars {form.description.length < 20 ? `(min 20)` : '✓'}</div>
          </div>

          {/* Project Type */}
          <div className="field">
            <label className="field-label">Project Type <span className="field-required">*</span></label>
            <div className="chips">
              {PROJECT_TYPES.map(t => (
                <button
                  key={t.value}
                  className={`chip ${form.project_type === t.value ? 'chip-active' : ''}`}
                  onClick={() => setForm(f => ({ ...f, project_type: t.value }))}
                >
                  <span>{t.icon}</span> {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* 3-column options */}
          <div className="three-cols">
            <div className="field">
              <label className="field-label">Team Size <span className="field-required">*</span></label>
              <div className="option-cards">
                {TEAM_SIZES.map(t => (
                  <button
                    key={t.value}
                    className={`option-card ${form.team_size === t.value ? 'option-active' : ''}`}
                    onClick={() => setForm(f => ({ ...f, team_size: t.value }))}
                  >
                    <span className="option-label">{t.label}</span>
                    <span className="option-sub mono">{t.sub}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="field">
              <label className="field-label">Budget <span className="field-required">*</span></label>
              <div className="option-cards">
                {BUDGETS.map(t => (
                  <button
                    key={t.value}
                    className={`option-card ${form.budget === t.value ? 'option-active' : ''}`}
                    onClick={() => setForm(f => ({ ...f, budget: t.value }))}
                  >
                    <span className="option-label">{t.label}</span>
                    <span className="option-sub mono">{t.sub}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="field">
              <label className="field-label">Timeline <span className="field-required">*</span></label>
              <div className="option-cards">
                {TIMELINES.map(t => (
                  <button
                    key={t.value}
                    className={`option-card ${form.timeline === t.value ? 'option-active' : ''}`}
                    onClick={() => setForm(f => ({ ...f, timeline: t.value }))}
                  >
                    <span className="option-label">{t.label}</span>
                    <span className="option-sub mono">{t.sub}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Priorities */}
          <div className="field">
            <label className="field-label">Priorities <span className="field-required">*</span> <span className="field-hint">(pick all that apply)</span></label>
            <div className="chips">
              {PRIORITIES.map(p => (
                <button
                  key={p.value}
                  className={`chip ${form.priorities.includes(p.value) ? 'chip-active' : ''}`}
                  onClick={() => togglePriority(p.value)}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {error && <div className="error-box mono">{error}</div>}

          <button
            className={`submit-btn ${isValid ? 'submit-ready' : 'submit-disabled'}`}
            onClick={handleSubmit}
            disabled={!isValid || loading}
          >
            {loading ? (
              <span className="loading-state">
                <span className="spinner" />
                <span className="mono loading-msg">{loadingMsg}</span>
              </span>
            ) : (
              <>Analyze My Stack <span className="btn-arrow">→</span></>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
