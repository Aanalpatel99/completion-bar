import { useState } from 'react'
import { PCard, CardHeader, CardBody, Input, AddButton, PillButton, EmptyState } from './UI'
import { useToast } from '../hooks/useToast'

const PERIODS = ['today', 'week', 'month', 'year']

export default function TasksTab({ state, addTodo, toggleTodo, deleteTodo }) {
  const [period, setPeriod] = useState('today')
  const [text, setText] = useState('')
  const toast = useToast()

  const handleAdd = () => {
    if (!text.trim()) return
    addTodo(period, text)
    setText('')
    toast('Pinned! 📌')
  }

  const todos = state.todos[period]
  const done = todos.filter(t => t.done).length

  return (
    <div className="tasks-grid">
      <PCard>
        <CardHeader icon="📌" bg="var(--lav3)" title="pinboard" sub={`${done} of ${todos.length} complete`} />
        <CardBody>
          <div style={{ display:'flex', gap:5, marginBottom:14 }}>
            {PERIODS.map(p => (
              <PillButton key={p} active={period === p} onClick={() => setPeriod(p)}>
                {p.charAt(0).toUpperCase() + p.slice(1)}
              </PillButton>
            ))}
          </div>
          <div style={{ display:'flex', gap:8, marginBottom:14 }}>
            <Input placeholder="What's on your mind?" value={text} onChange={setText} onEnter={handleAdd} />
            <AddButton onClick={handleAdd} label="pin" />
          </div>
          {todos.length === 0
            ? <EmptyState>Nothing pinned here yet…</EmptyState>
            : todos.map(t => (
              <div key={t.id} style={{ display:'flex', alignItems:'center', gap:10, padding:'11px 0', borderBottom:'1px solid rgba(196,181,253,0.15)' }}>
                <div onClick={() => { toggleTodo(period, t.id); if (!t.done) toast('Done! 🎉') }}
                  style={{
                    width:22, height:22, borderRadius:7, flexShrink:0, cursor:'pointer',
                    border: t.done ? 'none' : '1.5px solid var(--lav)',
                    background: t.done ? 'linear-gradient(135deg,var(--lav5),var(--pink))' : 'transparent',
                    display:'flex', alignItems:'center', justifyContent:'center', transition:'all 0.25s',
                  }}>
                  {t.done && <span style={{ color:'white', fontSize:11, fontWeight:700 }}>✓</span>}
                </div>
                <span style={{ flex:1, fontSize:14, color: t.done ? 'var(--soft)':'var(--text)', textDecoration: t.done ? 'line-through':'none' }}>{t.text}</span>
                <button onClick={() => deleteTodo(period, t.id)} style={{ background:'none', border:'none', cursor:'pointer', color:'var(--soft)', fontSize:18, padding:0 }}
                  onMouseEnter={e => e.currentTarget.style.color='var(--pink4)'}
                  onMouseLeave={e => e.currentTarget.style.color='var(--soft)'}>×</button>
              </div>
            ))
          }
        </CardBody>
      </PCard>

      {/* Stats summary card */}
      <PCard>
        <CardHeader icon="📊" bg="var(--mint3)" title="task summary" sub="across all timeframes" />
        <CardBody>
          {['today','week','month','year'].map(p => {
            const all = state.todos[p]
            const d = all.filter(t => t.done).length
            const pct = all.length ? Math.round((d/all.length)*100) : 0
            return (
              <div key={p} style={{ marginBottom:14 }}>
                <div style={{ display:'flex', justifyContent:'space-between', marginBottom:5 }}>
                  <span style={{ fontSize:13, fontWeight:500, textTransform:'capitalize', color:'var(--text)' }}>{p}</span>
                  <span style={{ fontSize:12, color:'var(--muted)' }}>{d}/{all.length}</span>
                </div>
                <div style={{ height:6, borderRadius:6, background:'var(--lav2)', overflow:'hidden' }}>
                  <div style={{ height:'100%', borderRadius:6, background:'linear-gradient(90deg,var(--lav5),var(--pink))', width:`${pct}%`, transition:'width 0.6s' }} />
                </div>
              </div>
            )
          })}
        </CardBody>
      </PCard>

      <style>{`
        .tasks-grid { display:grid; gap:16px; grid-template-columns:1fr; }
        @media(min-width:768px)  { .tasks-grid { grid-template-columns:1fr 1fr; } }
        @media(min-width:1024px) { .tasks-grid { grid-template-columns:2fr 1fr; } }
      `}</style>
    </div>
  )
}
