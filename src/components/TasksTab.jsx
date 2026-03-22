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
    <div style={{ padding: '0 20px', animation: 'rise 0.3s ease' }}>
      <PCard>
        <CardHeader icon="📌" bg="var(--lav3)" title="pinboard" sub={`${done}/${todos.length} complete`} />
        <CardBody>
          <div style={{ display: 'flex', gap: 5, marginBottom: 14 }}>
            {PERIODS.map(p => (
              <PillButton key={p} active={period === p} onClick={() => setPeriod(p)}>
                {p.charAt(0).toUpperCase() + p.slice(1)}
              </PillButton>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
            <Input
              placeholder="What's on your mind?"
              value={text} onChange={setText} onEnter={handleAdd}
            />
            <AddButton onClick={handleAdd} label="pin" />
          </div>
          {todos.length === 0
            ? <EmptyState>Nothing pinned here yet…</EmptyState>
            : todos.map(t => (
                <div key={t.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0', borderBottom: '1px solid rgba(196,181,253,0.15)' }}>
                  <div
                    onClick={() => { toggleTodo(period, t.id); if (!t.done) toast('Done! 🎉') }}
                    style={{
                      width: 22, height: 22, borderRadius: 7, flexShrink: 0, cursor: 'pointer',
                      border: t.done ? 'none' : '1.5px solid var(--lav)',
                      background: t.done ? 'linear-gradient(135deg,var(--lav5),var(--pink))' : 'transparent',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      transition: 'all 0.25s',
                    }}
                  >
                    {t.done && <span style={{ color: 'white', fontSize: 11, fontWeight: 700 }}>✓</span>}
                  </div>
                  <span style={{
                    flex: 1, fontSize: 14, color: t.done ? 'var(--soft)' : 'var(--text)',
                    textDecoration: t.done ? 'line-through' : 'none', transition: 'all 0.2s',
                  }}>{t.text}</span>
                  <button onClick={() => deleteTodo(period, t.id)} style={{
                    background: 'none', border: 'none', cursor: 'pointer',
                    color: 'var(--soft)', fontSize: 18, lineHeight: 1, padding: 0, transition: 'color 0.2s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--pink4)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--soft)'}
                  >×</button>
                </div>
              ))
          }
        </CardBody>
      </PCard>
    </div>
  )
}
