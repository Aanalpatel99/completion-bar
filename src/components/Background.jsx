export default function Background() {
  return (
    <>
      {/* Colour wash */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none',
        background: `
          radial-gradient(ellipse 80% 60% at 15% 0%, #e9e0ff44, transparent),
          radial-gradient(ellipse 60% 50% at 90% 10%, #fce7f344, transparent),
          radial-gradient(ellipse 50% 60% at 80% 90%, #d1fae538, transparent),
          radial-gradient(ellipse 40% 40% at 10% 85%, #fdf4ff38, transparent)
        `
      }} />

      {/* Animated orbs */}
      {[
        { w: 320, h: 320, bg: 'radial-gradient(circle,#d4ccfa70,transparent 70%)', top: -80, right: -70, delay: '0s' },
        { w: 260, h: 260, bg: 'radial-gradient(circle,#fbd4e770,transparent 70%)', bottom: 120, left: -70, delay: '-3s' },
        { w: 210, h: 210, bg: 'radial-gradient(circle,#c2f0de68,transparent 70%)', top: '45%', right: '5%', delay: '-5s' },
      ].map((o, i) => (
        <div key={i} style={{
          position: 'fixed', borderRadius: '50%',
          width: o.w, height: o.h, background: o.bg,
          top: o.top, bottom: o.bottom, left: o.left, right: o.right,
          zIndex: 0, pointerEvents: 'none',
          animation: `drift 8s ease-in-out ${o.delay} infinite`,
        }} />
      ))}

      {/* Grain */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', opacity: 0.03,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        backgroundSize: '200px',
      }} />

      {/* Top-left botanical deco */}
      <svg style={{ position: 'fixed', top: -10, left: -10, width: 200, zIndex: 0, pointerEvents: 'none', opacity: 0.08 }}
        viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
        <path d="M40 50 C45 40,55 40,60 50 C65 60,55 70,50 65 C45 70,35 60,40 50Z" fill="#c4b5fd"/>
        <path d="M80 90 C83 82,91 82,94 90 C97 98,91 104,87 101 C83 104,77 98,80 90Z" fill="#f9a8d4"/>
        <path d="M15 155 C19 145,29 145,33 155 C37 165,29 173,24 169 C19 173,11 165,15 155Z" fill="#6ee7b7"/>
        <line x1="50" y1="65" x2="50" y2="82" stroke="#c4b5fd" strokeWidth="1.2"/>
        <line x1="87" y1="101" x2="87" y2="116" stroke="#f9a8d4" strokeWidth="1"/>
        <circle cx="50" cy="44" r="2" fill="#c4b5fd"/><circle cx="47" cy="44" r="1.5" fill="#a78bfa"/><circle cx="53" cy="44" r="1.5" fill="#a78bfa"/>
        <path d="M20 80 Q40 60 60 80 Q80 100 100 80" stroke="#c4b5fd" strokeWidth="0.9" fill="none"/>
        <path d="M10 120 Q35 100 60 120 Q85 140 110 120" stroke="#f9a8d4" strokeWidth="0.7" fill="none"/>
        <circle cx="30" cy="28" r="3.5" fill="#c4b5fd"/><circle cx="62" cy="13" r="2" fill="#f9a8d4"/><circle cx="92" cy="33" r="2.5" fill="#6ee7b7"/>
      </svg>

      {/* Bottom-right botanical deco */}
      <svg style={{ position: 'fixed', bottom: -10, right: -10, width: 180, zIndex: 0, pointerEvents: 'none', opacity: 0.08, transform: 'rotate(180deg)' }}
        viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
        <path d="M40 50 C45 40,55 40,60 50 C65 60,55 70,50 65 C45 70,35 60,40 50Z" fill="#ede9ff"/>
        <path d="M90 20 C93 12,101 12,104 20 C107 28,101 34,97 31 C93 34,87 28,90 20Z" fill="#fce7f3"/>
        <path d="M130 70 C134 60,144 60,148 70 C152 80,144 88,139 84 C134 88,126 80,130 70Z" fill="#d1fae5"/>
        <circle cx="70" cy="100" r="3" fill="#c4b5fd"/><circle cx="100" cy="130" r="2.5" fill="#f9a8d4"/>
        <path d="M30 120 Q60 100 90 120 Q120 140 150 120" stroke="#c4b5fd" strokeWidth="0.8" fill="none"/>
      </svg>
    </>
  )
}
