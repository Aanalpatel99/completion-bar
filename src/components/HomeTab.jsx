import { PCard, CardHeader, CardBody, EmptyState } from './UI'

export default function HomeTab({ state, toggleTodo, setWater }) {
  const today = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  const latestSSE = state.sse[0]

  return (
    <div style={{ padding: '0 20px', animation: 'rise 0.3s ease' }}>

      {/* Today tasks quick view */}
      <PCard>
        <CardHeader icon="📌" bg="var(--lav3)" title="today's tasks" sub="pinned for today" />
        <CardBody>
          {state.todos.today.length === 0
            ? <EmptyState>Nothing pinned for today yet…</EmptyState>
            : state.todos.today.slice(0, 5).map(t => (
                <div key={t.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0', borderBottom: '1px solid rgba(196,181,253,0.15)' }}>
                  <div
                    onClick={() => toggleTodo('today', t.id)}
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
                    fontSize: 14, color: t.done ? 'var(--soft)' : 'var(--text)',
                    textDecoration: t.done ? 'line-through' : 'none', transition: 'all 0.2s', flex: 1,
                  }}>{t.text}</span>
                </div>
              ))
          }
        </CardBody>
      </PCard>

      {/* Water quick */}
      <PCard>
        <CardHeader icon="💧" bg="var(--mint3)" title="water today" sub={`${state.water} of 8 glasses`} />
        <CardBody>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 48, fontWeight: 300, color: 'var(--text)' }}>
              {state.water}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ height: 6, borderRadius: 6, background: 'var(--mint3)', overflow: 'hidden' }}>
                <div style={{ height: '100%', background: 'linear-gradient(90deg,var(--mint),var(--mint4))', borderRadius: 6, width: `${Math.round((state.water / 8) * 100)}%`, transition: 'width 0.5s' }} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: 7 }}>
              <button onClick={() => setWater(state.water - 1)} style={{ width: 34, height: 34, borderRadius: '50%', background: 'var(--lav3)', border: '1px solid var(--lav)', cursor: 'pointer', fontSize: 17, fontWeight: 500, color: 'var(--text)' }}>-</button>
              <button onClick={() => setWater(state.water + 1)} style={{ width: 34, height: 34, borderRadius: '50%', background: 'var(--mint4)', color: 'white', border: 'none', cursor: 'pointer', fontSize: 17, fontWeight: 500 }}>+</button>
            </div>
          </div>
        </CardBody>
      </PCard>

      {/* Wellness snapshot */}
      <PCard>
        <CardHeader icon="✨" bg="var(--pink3)" title="wellness" sub="latest snapshot" />
        <CardBody>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: 8 }}>
            {[
              { emoji: '😴', label: 'sleep', val: latestSSE ? latestSSE.sleep + '/10' : '—', bg: 'var(--lav3)' },
              { emoji: '🧘', label: 'stress', val: latestSSE ? latestSSE.stress + '/10' : '—', bg: 'var(--pink3)' },
              { emoji: '⚡', label: 'energy', val: latestSSE ? latestSSE.energy + '/10' : '—', bg: 'var(--mint3)' },
            ].map(item => (
              <div key={item.label} style={{ textAlign: 'center', background: item.bg, borderRadius: 16, padding: '14px 6px' }}>
                <div style={{ fontSize: 22 }}>{item.emoji}</div>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, color: 'var(--text)', margin: '3px 0' }}>{item.val}</div>
                <div style={{ fontSize: 10, color: 'var(--muted)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{item.label}</div>
              </div>
            ))}
          </div>
        </CardBody>
      </PCard>

    </div>
  )
}
