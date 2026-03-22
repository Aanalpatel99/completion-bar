export function PCard({ children, style }) {
  return (
    <div style={{
      background: 'white', borderRadius: 20, marginBottom: 16, overflow: 'hidden',
      boxShadow: '0 2px 18px rgba(160,140,220,0.1)',
      border: '1px solid rgba(196,181,253,0.18)', ...style
    }}>
      {children}
    </div>
  )
}

export function CardHeader({ icon, bg, title, sub }) {
  return (
    <div style={{ padding: '18px 18px 0', display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
      <div style={{
        width: 36, height: 36, borderRadius: 12, background: bg || 'var(--lav3)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0,
      }}>{icon}</div>
      <div>
        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18, fontWeight: 600, color: 'var(--text)' }}>{title}</div>
        {sub && <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 1, fontWeight: 300 }}>{sub}</div>}
      </div>
    </div>
  )
}

export function CardBody({ children }) {
  return <div style={{ padding: '0 18px 18px' }}>{children}</div>
}

export function Input({ placeholder, value, onChange, onEnter, type = 'text', step, style }) {
  return (
    <input
      type={type} step={step}
      placeholder={placeholder} value={value} onChange={e => onChange(e.target.value)}
      onKeyPress={e => e.key === 'Enter' && onEnter?.()}
      style={{
        width: '100%', padding: '11px 15px', borderRadius: 14,
        border: '1px solid rgba(196,181,253,0.45)', fontSize: 14,
        fontFamily: "'DM Sans', sans-serif", background: '#fdfcff',
        color: 'var(--text)', outline: 'none', transition: 'all 0.2s', ...style
      }}
      onFocus={e => { e.target.style.borderColor = 'var(--lav)'; e.target.style.background = 'white'; }}
      onBlur={e => { e.target.style.borderColor = 'rgba(196,181,253,0.45)'; e.target.style.background = '#fdfcff'; }}
    />
  )
}

export function AddButton({ onClick, label = '+' }) {
  return (
    <button onClick={onClick} style={{
      padding: '11px 16px', borderRadius: 14,
      background: 'var(--text)', color: 'white', border: 'none',
      cursor: 'pointer', fontSize: 14, fontWeight: 500,
      fontFamily: "'DM Sans', sans-serif", flexShrink: 0, transition: 'all 0.2s',
    }}
    onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
    onMouseLeave={e => e.currentTarget.style.opacity = '1'}
    >{label}</button>
  )
}

export function PillButton({ active, onClick, children, activeStyle }) {
  return (
    <button onClick={onClick} style={{
      flex: 1, padding: '7px 4px', borderRadius: 24, fontSize: 11, fontWeight: 500,
      cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", textAlign: 'center',
      transition: 'all 0.2s',
      border: active ? '1px solid var(--lav)' : '1px solid rgba(196,181,253,0.4)',
      background: active ? 'var(--lav3)' : 'transparent',
      color: active ? 'var(--lav4)' : 'var(--muted)',
      ...(active ? activeStyle : {})
    }}>{children}</button>
  )
}

export function SectionEyebrow({ children }) {
  return (
    <div style={{ fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 8 }}>
      {children}
    </div>
  )
}

export function EmptyState({ children }) {
  return (
    <div style={{ textAlign: 'center', padding: 20, color: 'var(--muted)', fontSize: 13, fontStyle: 'italic', fontFamily: "'Cormorant Garamond', serif" }}>
      {children}
    </div>
  )
}

export function LogButton({ onClick, children }) {
  return (
    <button onClick={onClick} style={{
      width: '100%', padding: 14, borderRadius: 16,
      background: 'linear-gradient(135deg,var(--lav4),var(--pink4))',
      color: 'white', border: 'none', cursor: 'pointer',
      fontFamily: "'Cormorant Garamond', serif", fontSize: 18,
      fontStyle: 'italic', letterSpacing: '0.5px', transition: 'all 0.2s', marginTop: 16,
    }}
    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(124,58,237,0.3)'; }}
    onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
    >{children}</button>
  )
}
