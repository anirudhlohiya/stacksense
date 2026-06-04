import { useState } from 'react'
import './Results.css'

const COMPONENT_ICONS = {
  frontend: '🖥️', backend: '⚙️', database: '🗄️',
  hosting: '☁️', auth: '🔐', extras: '🧩'
}

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false)
  const copy = () => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <button className="copy-btn mono" onClick={copy}>
      {copied ? '✓ copied' : 'copy'}
    </button>
  )
}

function Section({ title, accent, children }) {
  return (
    <div className="section">
      <div className="section-header">
        <span className="section-title">{title}</span>
        {accent && <span className="section-accent mono">{accent}</span>}
      </div>
      {children}
    </div>
  )
}

export default function Results({ result, formData, onReset }) {
  const [activeTab, setActiveTab] = useState('stack')

  const tabs = [
    { id: 'stack', label: '🏗️ Stack' },
    { id: 'alternatives', label: '⚖️ Alternatives' },
    { id: 'cost', label: '💰 Cost' },
    { id: 'scaffold', label: '🚀 Scaffold' },
  ]

  return (
    <div className="results-page">
      <div className="results-bg">
        <div className="grid-overlay" />
        <div className="glow glow-1" />
      </div>

      <div className="results-container">
        {/* Header */}
        <header className="results-header">
          <button className="back-btn mono" onClick={onReset}>← new analysis</button>
          <div className="logo-small">
            <span className="mono" style={{color: 'var(--accent)'}}>[ </span>
            StackSense
            <span className="mono" style={{color: 'var(--accent)'}}> ]</span>
          </div>
        </header>

        {/* Summary */}
        <div className="summary-card">
          <div className="summary-label mono">// analysis complete</div>
          <div className="summary-text">{result.summary}</div>
          <div className="summary-meta">
            <span className="meta-tag mono">
              {formData.project_type} · {formData.team_size} · {formData.budget} budget
            </span>
            <span className="mvp-tag">
              ⏱ {result.time_to_mvp}
            </span>
          </div>
        </div>

        {/* Red flags */}
        {result.red_flags?.length > 0 && (
          <div className="flags-card">
            <div className="flags-title">⚠️ Watch Out</div>
            <ul className="flags-list">
              {result.red_flags.map((f, i) => (
                <li key={i} className="flag-item mono">{f}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Tabs */}
        <div className="tabs">
          {tabs.map(t => (
            <button
              key={t.id}
              className={`tab ${activeTab === t.id ? 'tab-active' : ''}`}
              onClick={() => setActiveTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Tab: Stack */}
        {activeTab === 'stack' && (
          <Section title="Recommended Stack">
            <div className="stack-grid">
              {Object.entries(result.recommended_stack).map(([key, val]) => {
                if (key === 'extras') return null
                return (
                  <div key={key} className="stack-card">
                    <div className="stack-icon">{COMPONENT_ICONS[key]}</div>
                    <div className="stack-info">
                      <div className="stack-component mono">{key}</div>
                      <div className="stack-name">{val.name}</div>
                      <div className="stack-reason">{val.reason}</div>
                    </div>
                  </div>
                )
              })}
            </div>

            {result.recommended_stack.extras?.length > 0 && (
              <div className="extras-section">
                <div className="extras-title mono">// recommended extras</div>
                <div className="extras-grid">
                  {result.recommended_stack.extras.map((e, i) => (
                    <div key={i} className="extra-card">
                      <span className="extra-icon">🧩</span>
                      <div>
                        <div className="extra-name">{e.name}</div>
                        <div className="extra-reason">{e.reason}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </Section>
        )}

        {/* Tab: Alternatives */}
        {activeTab === 'alternatives' && (
          <Section title="Alternatives & Tradeoffs">
            <div className="alt-list">
              {result.alternatives?.map((a, i) => (
                <div key={i} className="alt-card">
                  <div className="alt-header">
                    <span className="alt-component mono">{a.component}</span>
                    <span className="alt-arrow">→</span>
                    <span className="alt-name">{a.alternative}</span>
                  </div>
                  <div className="alt-tradeoff">{a.tradeoff}</div>
                </div>
              ))}
            </div>
          </Section>
        )}

        {/* Tab: Cost */}
        {activeTab === 'cost' && (
          <Section title="Cost Estimate">
            <div className="cost-grid">
              <div className="cost-card cost-free">
                <div className="cost-tier">Free Tier</div>
                <div className="cost-amount mono">{result.cost_estimate?.monthly_free_tier}</div>
              </div>
              <div className="cost-card cost-startup">
                <div className="cost-tier">Startup</div>
                <div className="cost-amount mono">{result.cost_estimate?.monthly_startup}</div>
              </div>
              <div className="cost-card cost-scaled">
                <div className="cost-tier">Scaled</div>
                <div className="cost-amount mono">{result.cost_estimate?.monthly_scaled}</div>
              </div>
            </div>
            {result.cost_estimate?.notes && (
              <div className="cost-notes">{result.cost_estimate.notes}</div>
            )}
          </Section>
        )}

        {/* Tab: Scaffold */}
        {activeTab === 'scaffold' && (
          <Section title="Get Started">
            <div className="scaffold-block">
              <div className="scaffold-label mono">// folder structure</div>
              <div className="code-block">
                <CopyButton text={result.folder_structure} />
                <pre className="mono">{result.folder_structure}</pre>
              </div>
            </div>

            <div className="scaffold-block">
              <div className="scaffold-label mono">// scaffold commands</div>
              <div className="commands-list">
                {result.scaffold_commands?.map((cmd, i) => (
                  <div key={i} className="command-row">
                    <span className="cmd-prompt mono">$</span>
                    <span className="cmd-text mono">{cmd}</span>
                    <CopyButton text={cmd} />
                  </div>
                ))}
              </div>
            </div>
          </Section>
        )}
      </div>
    </div>
  )
}
