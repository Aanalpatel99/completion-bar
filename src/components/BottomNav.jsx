const NAV = [
  { id: 'home',     icon: '🏠', label: 'Home' },
  { id: 'tasks',    icon: '📌', label: 'Tasks' },
  { id: 'health',   icon: '💧', label: 'Health' },
  { id: 'analysis', icon: '🪞', label: 'Reflect' },
]

export default function BottomNav({ active, onChange }) {
  return (
    <div style={{
      position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)',
      width: '100%', maxWidth: 440, padding: '10px 20px 16px', zIndex: 100,
    }}>
      <div style={{
        background: 'rgba(253,248,244,0.92)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(196,181,253,0.35)', borderRadius: 26,
        display: 'flex', padding: 6, gap: 3,
        boxShadow: '0 -4px 30px rgba(150,130,220,0.1)',
      }}>
        {NAV.map(item => (
          <button key={item.id} onClick={() => onChange(item.id)} style={{
            flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center',
            gap: 3, cursor: 'pointer', padding: '9px 4px', borderRadius: 18,
            transition: 'all 0.2s', background: active === item.id
              ? 'linear-gradient(135deg,var(--lav3),var(--pink3))' : 'none',
            border: 'none', fontFamily: 'inherit',
          }}>
            <span style={{ fontSize: 19, lineHeight: 1 }}>{item.icon}</span>
            <span style={{ fontSize: 10, fontWeight: 500, color: active === item.id ? 'var(--lav4)' : 'var(--muted)' }}>
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
