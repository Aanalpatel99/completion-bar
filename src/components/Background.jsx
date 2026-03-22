export default function Background() {
  return (
    <>
      {/* Base */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', background: 'var(--cream)' }} />

      {/* Large colour wash */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none',
        background: `
          radial-gradient(ellipse 90% 70% at 10% -5%, #e9e0ff55, transparent 60%),
          radial-gradient(ellipse 70% 55% at 95%  5%, #fce7f355, transparent 60%),
          radial-gradient(ellipse 60% 65% at 85% 95%, #d1fae548, transparent 60%),
          radial-gradient(ellipse 50% 45% at  5% 90%, #fdf4ff48, transparent 60%),
          radial-gradient(ellipse 40% 30% at 50% 50%, #fce7f322, transparent 70%)
        `
      }} />

      {/* Dot grid */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', opacity: 0.35,
        backgroundImage: 'radial-gradient(circle, #c4b5fd44 1px, transparent 1px)',
        backgroundSize: '28px 28px',
      }} />

      {/* Grain */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', opacity: 0.04,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        backgroundSize: '180px',
      }} />

      {/* Animated orbs */}
      {[
        { w: 480, h: 480, bg: 'radial-gradient(circle,#d4ccfa60,transparent 68%)', top: -140, right: -120, delay: '0s',   anim: 'drift' },
        { w: 380, h: 380, bg: 'radial-gradient(circle,#fbd4e760,transparent 68%)', bottom: 60,  left: -120, delay: '-3.5s', anim: 'driftReverse' },
        { w: 280, h: 280, bg: 'radial-gradient(circle,#c2f0de58,transparent 68%)', top: '38%',  right: '8%', delay: '-6s',   anim: 'drift' },
        { w: 200, h: 200, bg: 'radial-gradient(circle,#fce7f358,transparent 68%)', top: '60%',  left: '5%',  delay: '-2s',   anim: 'driftReverse' },
        { w: 160, h: 160, bg: 'radial-gradient(circle,#e9e0ff50,transparent 68%)', top: '20%',  left: '35%', delay: '-8s',   anim: 'drift' },
      ].map((o, i) => (
        <div key={i} style={{
          position: 'fixed', borderRadius: '50%',
          width: o.w, height: o.h, background: o.bg,
          top: o.top, bottom: o.bottom, left: o.left, right: o.right,
          zIndex: 0, pointerEvents: 'none',
          animation: `${o.anim} ${8 + i}s ease-in-out ${o.delay} infinite`,
        }} />
      ))}

      {/* Rotating dashed rings — top right */}
      <svg style={{ position: 'fixed', top: -60, right: -60, width: 320, height: 320, zIndex: 0, pointerEvents: 'none', opacity: 0.06, animation: 'slowSpin 40s linear infinite' }}
        viewBox="0 0 320 320" xmlns="http://www.w3.org/2000/svg">
        <circle cx="160" cy="160" r="140" fill="none" stroke="#c4b5fd" strokeWidth="1"   strokeDasharray="6 10"/>
        <circle cx="160" cy="160" r="110" fill="none" stroke="#f9a8d4" strokeWidth="0.5" strokeDasharray="3 14"/>
        <circle cx="160" cy="160" r="80"  fill="none" stroke="#6ee7b7" strokeWidth="0.8" strokeDasharray="4 8"/>
      </svg>

      {/* Rotating dashed rings — bottom left */}
      <svg style={{ position: 'fixed', bottom: -60, left: -60, width: 260, height: 260, zIndex: 0, pointerEvents: 'none', opacity: 0.05, animation: 'slowSpin 50s linear infinite reverse' }}
        viewBox="0 0 260 260" xmlns="http://www.w3.org/2000/svg">
        <circle cx="130" cy="130" r="110" fill="none" stroke="#a78bfa" strokeWidth="1"   strokeDasharray="5 9"/>
        <circle cx="130" cy="130" r="85"  fill="none" stroke="#f9a8d4" strokeWidth="0.6" strokeDasharray="3 12"/>
      </svg>

      {/* Top-left botanical */}
      <svg style={{ position: 'fixed', top: -20, left: -20, width: 280, zIndex: 0, pointerEvents: 'none', opacity: 0.1 }}
        viewBox="0 0 280 280" xmlns="http://www.w3.org/2000/svg">
        <path d="M60 80 C68 62,84 62,92 80 C100 98,84 112,76 106 C68 112,52 98,60 80Z" fill="#c4b5fd"/>
        <path d="M110 130 C115 118,127 118,132 130 C137 142,127 150,121 146 C115 150,105 142,110 130Z" fill="#f9a8d4"/>
        <path d="M25 190 C31 174,47 174,53 190 C59 206,47 218,39 212 C31 218,19 206,25 190Z" fill="#6ee7b7"/>
        <path d="M150 60 C155 50,165 50,170 60 C175 70,165 78,160 74 C155 78,145 70,150 60Z" fill="#a78bfa"/>
        <line x1="76"  y1="106" x2="76"  y2="126" stroke="#c4b5fd" strokeWidth="1.5"/>
        <line x1="121" y1="146" x2="121" y2="163" stroke="#f9a8d4" strokeWidth="1.2"/>
        <line x1="39"  y1="212" x2="39"  y2="228" stroke="#6ee7b7" strokeWidth="1.2"/>
        <line x1="160" y1="74"  x2="160" y2="92"  stroke="#a78bfa" strokeWidth="1"/>
        <circle cx="76" cy="70" r="3" fill="#c4b5fd"/><circle cx="72" cy="70" r="2" fill="#a78bfa"/><circle cx="80" cy="70" r="2" fill="#a78bfa"/>
        <path d="M30 100 Q55 78 80 100 Q105 122 130 100" stroke="#c4b5fd" strokeWidth="0.9" fill="none"/>
        <path d="M15 148 Q45 124 75 148 Q105 172 135 148" stroke="#f9a8d4" strokeWidth="0.7" fill="none"/>
        <circle cx="42" cy="42" r="4"   fill="#c4b5fd" opacity="0.7"/>
        <circle cx="90" cy="22" r="2.5" fill="#f9a8d4" opacity="0.6"/>
        <circle cx="130" cy="46" r="3"  fill="#6ee7b7" opacity="0.6"/>
        <circle cx="180" cy="28" r="2"  fill="#a78bfa" opacity="0.5"/>
      </svg>

      {/* Bottom-right botanical */}
      <svg style={{ position: 'fixed', bottom: -20, right: -20, width: 240, height: 240, zIndex: 0, pointerEvents: 'none', opacity: 0.09, transform: 'rotate(180deg)' }}
        viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg">
        <path d="M60 80 C68 62,84 62,92 80 C100 98,84 112,76 106 C68 112,52 98,60 80Z" fill="#ede9ff"/>
        <path d="M110 130 C115 118,127 118,132 130 C137 142,127 150,121 146 C115 150,105 142,110 130Z" fill="#fce7f3"/>
        <path d="M25 190 C31 174,47 174,53 190 C59 206,47 218,39 212 C31 218,19 206,25 190Z" fill="#d1fae5"/>
        <line x1="76"  y1="106" x2="76"  y2="124" stroke="#ede9ff" strokeWidth="1.5"/>
        <line x1="121" y1="146" x2="121" y2="162" stroke="#fce7f3" strokeWidth="1.2"/>
        <path d="M30 100 Q55 78 80 100 Q105 122 130 100" stroke="#ede9ff" strokeWidth="0.9" fill="none"/>
        <circle cx="42" cy="42" r="4"   fill="#c4b5fd" opacity="0.6"/>
        <circle cx="90" cy="22" r="2.5" fill="#f9a8d4" opacity="0.5"/>
        <circle cx="130" cy="46" r="3"  fill="#6ee7b7" opacity="0.5"/>
      </svg>

      {/* Sparkle centre accent */}
      <svg style={{ position: 'fixed', top: '44%', left: '50%', transform: 'translateX(-50%)', width: 80, zIndex: 0, pointerEvents: 'none', opacity: 0.06, animation: 'pulse 5s ease-in-out infinite' }}
        viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
        <path d="M40 8 L42 38 L40 72 L38 38 Z" fill="#c4b5fd"/>
        <path d="M8 40 L38 42 L72 40 L38 38 Z" fill="#f9a8d4"/>
        <path d="M16 16 L39 39 L64 64 L39 39 Z" fill="#6ee7b7" opacity="0.7"/>
        <path d="M64 16 L41 39 L16 64 L41 39 Z" fill="#a78bfa" opacity="0.7"/>
      </svg>
    </>
  )
}
