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

function AppInner() {
  const [tab, setTab] = useState('home')
  const store = useStore()
  const { state, completion, setMood, setQuoteIdx } = store

  const handleMood = (m) => {
    setMood(m)
  }

  const handleNextQuote = () => {
    setQuoteIdx((state.quoteIdx + 1) % QUOTES.length)
  }

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <Background />

      <div style={{ position: 'relative', zIndex: 1, maxWidth: 440, margin: '0 auto', paddingBottom: 96 }}>
        <Masthead />
        <MoodPicker mood={state.mood} onMood={handleMood} />
        <CompletionCard pct={completion} />
        <QuoteCard quoteIdx={state.quoteIdx} onNext={handleNextQuote} />

        {/* Pill nav */}
        <div style={{ display: 'flex', gap: 7, padding: '4px 20px 16px', overflowX: 'auto', scrollbarWidth: 'none' }}>
          {[
            { id: 'home', label: '🏠 home' },
            { id: 'tasks', label: '✅ tasks' },
            { id: 'health', label: '💧 health' },
            { id: 'analysis', label: '📊 reflect' },
          ].map(p => (
            <button key={p.id} onClick={() => setTab(p.id)} style={{
              flexShrink: 0, padding: '8px 18px', borderRadius: 24, fontSize: 12, fontWeight: 500,
              cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", letterSpacing: '0.2px', transition: 'all 0.2s',
              background: tab === p.id ? 'var(--text)' : 'rgba(255,255,255,0.5)',
              color: tab === p.id ? 'white' : 'var(--muted)',
              border: tab === p.id ? '1px solid var(--text)' : '1px solid rgba(196,181,253,0.4)',
              boxShadow: tab === p.id ? '0 4px 14px rgba(30,18,48,0.2)' : 'none',
              transform: tab === p.id ? 'translateY(-2px)' : 'none',
            }}>{p.label}</button>
          ))}
        </div>

        {tab === 'home' && (
          <HomeTab state={state} toggleTodo={store.toggleTodo} setWater={store.setWater} />
        )}
        {tab === 'tasks' && (
          <TasksTab state={state} addTodo={store.addTodo} toggleTodo={store.toggleTodo} deleteTodo={store.deleteTodo} />
        )}
        {tab === 'health' && (
          <HealthTab state={state} setWater={store.setWater} addFood={store.addFood} deleteFood={store.deleteFood} logSSE={store.logSSE} />
        )}
        {tab === 'analysis' && (
          <AnalysisTab state={state} addAnalysis={store.addAnalysis} deleteAnalysis={store.deleteAnalysis} />
        )}
      </div>

      <BottomNav active={tab} onChange={setTab} />
    </div>
  )
}

export default function App() {
  return (
    <ToastProvider>
      <AppInner />
    </ToastProvider>
  )
}
