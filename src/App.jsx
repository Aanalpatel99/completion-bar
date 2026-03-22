import { useState } from 'react'
import { ToastProvider } from './hooks/useToast'
import { useStore } from './hooks/useStore'
import Background from './components/Background'
import { Masthead, MoodPicker, CompletionCard, QuoteCard, QUOTES } from './components/Header'
import HomeTab from './components/HomeTab'
import TasksTab from './components/TasksTab'
import HealthTab from './components/HealthTab'
import AnalysisTab from './components/AnalysisTab'
import BottomNav from './components/BottomNav'

const NAV = [
  { id: 'home',     icon: '🏠', label: 'Home' },
  { id: 'tasks',    icon: '📌', label: 'Tasks' },
  { id: 'health',   icon: '💧', label: 'Health' },
  { id: 'analysis', icon: '🪞', label: 'Reflect' },
]

function SidebarNav({ active, onChange }) {
  const today = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric' })
  return (
    <nav className="sidebar-nav">
      <div className="sidebar-brand">completion <em>bar</em></div>
      {NAV.map(item => (
        <button
          key={item.id}
          className={`sidebar-item${active === item.id ? ' active' : ''}`}
          onClick={() => onChange(item.id)}
        >
          <span className="sidebar-item-icon">{item.icon}</span>
          {item.label}
        </button>
      ))}
      <div className="sidebar-footer">{today}<br />your daily ritual 🌸</div>
    </nav>
  )
}

function AppInner() {
  const [tab, setTab] = useState('home')
  const store = useStore()
  const { state, completion, setMood, setQuoteIdx } = store
  const handleNextQuote = () => setQuoteIdx((state.quoteIdx + 1) % QUOTES.length)

  return (
    <div className="app-shell">
      <Background />
      <SidebarNav active={tab} onChange={setTab} />

      <div className="main-area">

        {/* ── Header ── */}
        <div className="header-area">
          <Masthead />
        </div>

        {/* ── Mood picker ── */}
        <MoodPicker mood={state.mood} onMood={setMood} />

        {/* ── Completion + Quote ── */}
        <div className="comp-quote-row" style={{ padding: '0 16px', marginBottom: 8 }}>
          <CompletionCard pct={completion} />
          <QuoteCard quoteIdx={state.quoteIdx} onNext={handleNextQuote} />
        </div>

        {/* ── Mobile pill nav ── */}
        <div className="pill-nav-wrap" style={{
          gap: 7, padding: '4px 16px 14px', overflowX: 'auto', scrollbarWidth: 'none',
        }}>
          {NAV.map(p => (
            <button key={p.id} onClick={() => setTab(p.id)} style={{
              flexShrink: 0, padding: '8px 18px', borderRadius: 24,
              fontSize: 12, fontWeight: 500, cursor: 'pointer',
              fontFamily: "'DM Sans', sans-serif", transition: 'all 0.2s',
              background: tab === p.id ? 'var(--text)' : 'rgba(255,255,255,0.55)',
              color:     tab === p.id ? 'white'      : 'var(--muted)',
              border:    tab === p.id ? '1px solid var(--text)' : '1px solid rgba(196,181,253,0.4)',
              boxShadow: tab === p.id ? '0 4px 14px rgba(30,18,48,0.18)' : 'none',
              transform: tab === p.id ? 'translateY(-2px)' : 'none',
            }}>
              {p.icon} {p.label}
            </button>
          ))}
        </div>

        {/* ── Tab content ── */}
        <div className="tab-section" key={tab} style={{ animation: 'rise 0.3s ease' }}>
          {tab === 'home'     && <HomeTab     state={state} toggleTodo={store.toggleTodo} setWater={store.setWater} />}
          {tab === 'tasks'    && <TasksTab    state={state} addTodo={store.addTodo} toggleTodo={store.toggleTodo} deleteTodo={store.deleteTodo} />}
          {tab === 'health'   && <HealthTab   state={state} setWater={store.setWater} addFood={store.addFood} deleteFood={store.deleteFood} logSSE={store.logSSE} />}
          {tab === 'analysis' && <AnalysisTab state={state} addAnalysis={store.addAnalysis} deleteAnalysis={store.deleteAnalysis} />}
        </div>

      </div>

      <div className="bottom-nav-wrap">
        <BottomNav active={tab} onChange={setTab} />
      </div>
    </div>
  )
}

export default function App() {
  return <ToastProvider><AppInner /></ToastProvider>
}
