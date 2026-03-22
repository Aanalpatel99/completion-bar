import { PCard, CardHeader, CardBody, EmptyState } from './UI'

export default function HomeTab({ state, toggleTodo, setWater }) {
  const latestSSE = state.sse[0]

  const CheckItem = ({ t }) => (
    <div style={{ display:'flex', alignItems:'center', gap:10, padding:'10px 0', borderBottom:'1px solid rgba(196,181,253,0.15)' }}>
      <div onClick={() => toggleTodo('today', t.id)} style={{
        width:22, height:22, borderRadius:7, flexShrink:0, cursor:'pointer',
        border: t.done ? 'none' : '1.5px solid var(--lav)',
        background: t.done ? 'linear-gradient(135deg,var(--lav5),var(--pink))' : 'transparent',
        display:'flex', alignItems:'center', justifyContent:'center', transition:'all 0.25s',
      }}>
        {t.done && <span style={{ color:'white', fontSize:11, fontWeight:700 }}>✓</span>}
      </div>
      <span style={{ fontSize:14, color: t.done ? 'var(--soft)':'var(--text)', textDecoration: t.done ? 'line-through':'none', flex:1 }}>{t.text}</span>
    </div>
  )

  return (
    /* Desktop: 3 columns. Tablet: 2 columns. Mobile: 1 column */
    <div className="home-grid">
      <PCard>
        <CardHeader icon="📌" bg="var(--lav3)" title="today's tasks" sub="pinned for today" />
        <CardBody>
          {state.todos.today.length === 0
            ? <EmptyState>Nothing pinned for today yet…</EmptyState>
            : state.todos.today.slice(0, 6).map(t => <CheckItem key={t.id} t={t} />)
          }
        </CardBody>
      </PCard>

      <PCard>
        <CardHeader icon="💧" bg="var(--mint3)" title="water today" sub={`${state.water} of 8 glasses`} />
        <CardBody>
          {/* Drop grid visual */}
          <div style={{ display:'flex', flexWrap:'wrap', gap:6, justifyContent:'center', marginBottom:16 }}>
            {Array.from({length:8},(_,i) => (
              <svg key={i} onClick={() => setWater(state.water === i+1 ? i : i+1)}
                viewBox="0 0 38 46" xmlns="http://www.w3.org/2000/svg"
                style={{ width:34, height:42, cursor:'pointer', transition:'all 0.2s', transform: i < state.water ? 'scale(1.08)':'scale(1)' }}>
                <path d="M19 3 C19 3 4 18 4 29 a15 15 0 0 0 30 0 C34 18 19 3 19 3Z"
                  fill={i < state.water ? '#6ee7b7' : '#f0fff8'}
                  stroke={i < state.water ? '#065f46' : '#6ee7b7'} strokeWidth="1.5"/>
              </svg>
            ))}
          </div>
          <div style={{ display:'flex', gap:8, justifyContent:'center' }}>
            <button onClick={() => setWater(state.water - 1)} style={{ padding:'8px 20px', borderRadius:20, fontSize:13, fontWeight:500, fontFamily:"'DM Sans',sans-serif", cursor:'pointer', background:'var(--lav3)', color:'var(--lav4)', border:'1px solid var(--lav)' }}>− remove</button>
            <button onClick={() => setWater(state.water + 1)} style={{ padding:'8px 20px', borderRadius:20, fontSize:13, fontWeight:500, fontFamily:"'DM Sans',sans-serif", cursor:'pointer', background:'var(--mint4)', color:'white', border:'none' }}>+ add</button>
          </div>
        </CardBody>
      </PCard>

      <PCard>
        <CardHeader icon="✨" bg="var(--pink3)" title="wellness snapshot" sub="latest log" />
        <CardBody>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3,minmax(0,1fr))', gap:8 }}>
            {[
              { emoji:'😴', label:'sleep',  val: latestSSE ? latestSSE.sleep+'/10'  : '—', bg:'var(--lav3)' },
              { emoji:'🧘', label:'stress', val: latestSSE ? latestSSE.stress+'/10' : '—', bg:'var(--pink3)' },
              { emoji:'⚡', label:'energy', val: latestSSE ? latestSSE.energy+'/10' : '—', bg:'var(--mint3)' },
            ].map(item => (
              <div key={item.label} style={{ textAlign:'center', background:item.bg, borderRadius:16, padding:'14px 6px' }}>
                <div style={{ fontSize:24 }}>{item.emoji}</div>
                <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:20, color:'var(--text)', margin:'4px 0' }}>{item.val}</div>
                <div style={{ fontSize:10, color:'var(--muted)', fontWeight:500, textTransform:'uppercase', letterSpacing:'0.5px' }}>{item.label}</div>
              </div>
            ))}
          </div>
        </CardBody>
      </PCard>

      <style>{`
        .home-grid { display: grid; gap: 16px; grid-template-columns: 1fr; }
        @media (min-width: 768px)  { .home-grid { grid-template-columns: 1fr 1fr; } }
        @media (min-width: 1024px) { .home-grid { grid-template-columns: 1fr 1fr 1fr; } }
      `}</style>
    </div>
  )
}
