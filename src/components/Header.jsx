const QUOTES = [
  "Small steps every day lead to big changes over time.",
  "You don't have to be perfect. You just have to keep going.",
  "Take care of your body — it's the only place you have to live.",
  "Progress, not perfection.",
  "Every morning is a fresh start. Make it count.",
  "Rest is not laziness. It's part of the process.",
  "What you do daily determines who you become.",
  "Discipline is choosing what you want most over what you want now.",
  "Your only competition is who you were yesterday.",
  "Nourish your mind, body, and soul — all three matter.",
]

export { QUOTES }

export function Masthead() {
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
  return (
    <div style={{ padding: '32px 20px 8px', position: 'relative' }}>
      <div style={{ fontSize: 10, fontWeight: 500, letterSpacing: '2.5px', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 8 }}>
        your daily ritual
      </div>
      <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 38, fontWeight: 300, color: 'var(--text)', lineHeight: 1, letterSpacing: '-0.5px' }}>
        completion <em style={{ fontStyle: 'italic', color: 'var(--lav4)' }}>bar</em>
      </div>
      <div style={{ height: 1, background: 'linear-gradient(90deg,var(--lav),var(--pink),transparent)', margin: '12px 0 6px' }} />
      <div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 300 }}>{today}</div>
      <div style={{
        position: 'absolute', top: 32, right: 20,
        width: 52, height: 52, borderRadius: '50%',
        background: 'var(--lav2)', border: '2px solid var(--soft)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 22, boxShadow: '0 2px 12px rgba(160,140,220,0.2)'
      }}>🌸</div>
    </div>
  )
}

export function MoodPicker({ mood, onMood }) {
  const moods = [
    { id: 'amazing', em: '🤩', label: 'amazing' },
    { id: 'good',    em: '😊', label: 'good' },
    { id: 'okay',   em: '😌', label: 'okay' },
    { id: 'low',    em: '😔', label: 'low' },
    { id: 'stressed', em: '😤', label: 'stressed' },
  ]
  return (
    <div style={{ padding: '14px 20px' }}>
      <div style={{ fontSize: 10, fontWeight: 500, letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 10 }}>
        today's mood
      </div>
      <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 4, scrollbarWidth: 'none' }}>
        {moods.map(m => (
          <button key={m.id} onClick={() => onMood(m.id)} style={{
            flexShrink: 0, width: 68, background: 'white', borderRadius: 12,
            padding: '10px 6px 8px', textAlign: 'center', cursor: 'pointer',
            border: mood === m.id ? '1.5px solid var(--lav)' : '1.5px solid transparent',
            background: mood === m.id ? 'var(--lav3)' : 'white',
            transform: mood === m.id ? 'translateY(-4px) rotate(-1deg)' : 'none',
            boxShadow: mood === m.id ? '0 8px 24px rgba(160,140,220,0.22)' : '0 1px 8px rgba(160,140,220,0.1)',
            transition: 'all 0.25s',
            fontFamily: 'inherit',
          }}>
            <span style={{ fontSize: 24, display: 'block', marginBottom: 4 }}>{m.em}</span>
            <span style={{ fontSize: 9, fontWeight: 500, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{m.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

export function CompletionCard({ pct }) {
  const decos = ['✦', '🌱', '🌸', '🌺', '🌟']
  const msgs = [
    'Begin your ritual — log something beautiful ✦',
    'A lovely start — keep going 🌸',
    'Blooming beautifully, keep it up ✨',
    'Nearly complete — you\'re radiant 🌟',
    'A perfect day. Every petal in place 🌸',
  ]
  const idx = Math.min(4, Math.floor(pct / 25))
  return (
    <div className="comp-card-wrap" style={{ padding: '0 20px 16px' }}>
      <div style={{
        background: 'white', borderRadius: 24, overflow: 'hidden',
        boxShadow: '0 2px 20px rgba(160,140,220,0.12)',
        border: '1px solid rgba(196,181,253,0.3)',
      }}>
        <div style={{
          background: 'linear-gradient(135deg,#ede9ff,#fce7f3,#d1fae5)',
          padding: '20px 22px 16px', position: 'relative',
        }}>
          <div style={{
            position: 'absolute', right: 20, top: '50%', transform: 'translateY(-50%)',
            fontFamily: "'Cormorant Garamond', serif", fontSize: 64, fontWeight: 300,
            color: 'rgba(124,58,237,0.1)', lineHeight: 1, userSelect: 'none',
          }}>{decos[idx]}</div>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 52, fontWeight: 300, color: 'var(--text)', lineHeight: 1 }}>
            {pct}%
          </div>
          <div style={{ fontSize: 11, letterSpacing: '1.5px', textTransform: 'uppercase', color: 'var(--muted)', marginTop: 2 }}>
            today's completion
          </div>
        </div>
        <div style={{ padding: '16px 22px 20px' }}>
          <div style={{ height: 6, borderRadius: 6, background: 'var(--lav2)', overflow: 'hidden', marginBottom: 10 }}>
            <div style={{
              height: '100%', borderRadius: 6,
              background: 'linear-gradient(90deg,var(--lav5),var(--pink),var(--mint))',
              width: `${pct}%`, transition: 'width 0.9s cubic-bezier(.4,0,.2,1)',
            }} />
          </div>
          <div style={{ fontSize: 13, color: 'var(--muted)', fontStyle: 'italic', fontFamily: "'Cormorant Garamond', serif" }}>
            {msgs[idx]}
          </div>
        </div>
      </div>
    </div>
  )
}

export function QuoteCard({ quoteIdx, onNext }) {
  return (
    <div className="quote-card-wrap" style={{ padding: '0 20px 16px' }}>
      <div style={{
        background: 'white', borderRadius: '16px 16px 4px 4px', padding: '20px 22px',
        position: 'relative', boxShadow: '0 2px 16px rgba(160,140,220,0.1)',
        border: '1px solid rgba(196,181,253,0.2)',
        clipPath: 'polygon(0 0,100% 0,100% calc(100% - 0px),98% 100%,96% calc(100% - 6px),94% 100%,92% calc(100% - 6px),90% 100%,88% calc(100% - 6px),86% 100%,84% calc(100% - 6px),82% 100%,80% calc(100% - 6px),78% 100%,76% calc(100% - 6px),74% 100%,72% calc(100% - 6px),70% 100%,68% calc(100% - 6px),66% 100%,64% calc(100% - 6px),62% 100%,60% calc(100% - 6px),58% 100%,56% calc(100% - 6px),54% 100%,52% calc(100% - 6px),50% 100%,48% calc(100% - 6px),46% 100%,44% calc(100% - 6px),42% 100%,40% calc(100% - 6px),38% 100%,36% calc(100% - 6px),34% 100%,32% calc(100% - 6px),30% 100%,28% calc(100% - 6px),26% 100%,24% calc(100% - 6px),22% 100%,20% calc(100% - 6px),18% 100%,16% calc(100% - 6px),14% 100%,12% calc(100% - 6px),10% 100%,8% calc(100% - 6px),6% 100%,4% calc(100% - 6px),2% 100%,0 calc(100% - 0px))',
      }}>
        <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 52, fontWeight: 600, color: 'var(--lav)', lineHeight: 0.7, display: 'block', marginBottom: 10 }}>"</span>
        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', fontSize: 17, lineHeight: 1.65, color: 'var(--text)' }}>
          {QUOTES[quoteIdx]}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 14 }}>
          <span style={{ fontSize: 10, letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--lav4)', fontWeight: 500 }}>daily spark</span>
          <button onClick={onNext} style={{
            fontSize: 12, color: 'var(--lav4)', background: 'var(--lav3)', border: 'none',
            borderRadius: 20, padding: '5px 14px', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
            fontWeight: 500, transition: 'all 0.2s',
          }}>↻ new quote</button>
        </div>
      </div>
    </div>
  )
}
