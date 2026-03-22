export default function Background() {
  return (
    <>
      {/* White base */}
      <div style={{ position:'fixed', inset:0, zIndex:0, pointerEvents:'none', background:'#fffcfe' }} />

      {/* Full-screen SVG doodle layer — inspired by your reference images */}
      <svg
        style={{ position:'fixed', inset:0, width:'100%', height:'100%', zIndex:0, pointerEvents:'none' }}
        viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* ── TOP LEFT cluster ── */}
        {/* Mint blob */}
        <ellipse cx="60" cy="120" rx="110" ry="130" fill="#b8ede0" opacity="0.55" transform="rotate(-15 60 120)"/>
        {/* Purple flower */}
        <g transform="translate(130,60)" opacity="0.75">
          <ellipse cx="0" cy="-18" rx="9" ry="17" fill="#c4b5fd" transform="rotate(0)"/>
          <ellipse cx="0" cy="-18" rx="9" ry="17" fill="#c4b5fd" transform="rotate(60)"/>
          <ellipse cx="0" cy="-18" rx="9" ry="17" fill="#c4b5fd" transform="rotate(120)"/>
          <ellipse cx="0" cy="-18" rx="9" ry="17" fill="#c4b5fd" transform="rotate(180)"/>
          <ellipse cx="0" cy="-18" rx="9" ry="17" fill="#c4b5fd" transform="rotate(240)"/>
          <ellipse cx="0" cy="-18" rx="9" ry="17" fill="#c4b5fd" transform="rotate(300)"/>
          <circle cx="0" cy="0" r="7" fill="#a78bfa"/>
        </g>
        {/* Pink dots scatter */}
        {[[40,200],[60,230],[85,215],[50,250],[75,265],[95,245],[35,270]].map(([x,y],i)=>(
          <circle key={`tld${i}`} cx={x} cy={y} r={i%2===0?4:3} fill="#f9a8d4" opacity="0.7"/>
        ))}
        {/* Swirly arrow */}
        <path d="M20 160 Q50 140 70 165 Q90 190 65 195" stroke="#b8ede0" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
        <polygon points="62,188 72,198 58,200" fill="#b8ede0" opacity="0.8"/>
        {/* Small white snowflake on blob */}
        <g transform="translate(55,110)" stroke="white" strokeWidth="2.5" opacity="0.8">
          <line x1="-10" y1="0" x2="10" y2="0"/><line x1="0" y1="-10" x2="0" y2="10"/>
          <line x1="-7" y1="-7" x2="7" y2="7"/><line x1="7" y1="-7" x2="-7" y2="7"/>
        </g>

        {/* ── TOP RIGHT cluster ── */}
        {/* Yellow-green blob */}
        <path d="M1310 0 Q1380 10 1440 20 L1440 0 Z" fill="#e8f5b8" opacity="0.6"/>
        <ellipse cx="1360" cy="80" rx="130" ry="100" fill="#e8f5c8" opacity="0.5" transform="rotate(10 1360 80)"/>
        {/* Pink zigzag strokes */}
        <g stroke="#f9a8d4" strokeWidth="5" strokeLinecap="round" opacity="0.8">
          <line x1="1340" y1="80"  x2="1360" y2="120"/>
          <line x1="1360" y1="120" x2="1380" y2="80"/>
          <line x1="1380" y1="80"  x2="1400" y2="120"/>
          <line x1="1400" y1="120" x2="1420" y2="80"/>
        </g>
        {/* Curly line top-right */}
        <path d="M1360 5 Q1400 30 1390 60 Q1380 90 1410 100" stroke="#c4b5fd" strokeWidth="2" fill="none" strokeLinecap="round"/>
        {/* Small arrow */}
        <path d="M1310 60 L1330 60" stroke="#e8f5b8" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M1325 55 L1333 60 L1325 65" stroke="#e8f5b8" strokeWidth="2.5" fill="none" strokeLinecap="round"/>

        {/* ── BOTTOM LEFT cluster ── */}
        {/* Large purple blob */}
        <ellipse cx="80" cy="820" rx="120" ry="130" fill="#ddd6fe" opacity="0.55" transform="rotate(10 80 820)"/>
        {/* Snowflake on purple blob */}
        <g transform="translate(65,800)" stroke="white" strokeWidth="2.5" opacity="0.85">
          <line x1="-12" y1="0" x2="12" y2="0"/><line x1="0" y1="-12" x2="0" y2="12"/>
          <line x1="-8" y1="-8" x2="8" y2="8"/><line x1="8" y1="-8" x2="-8" y2="8"/>
        </g>
        {/* Yellow zigzag bottom-left */}
        <g stroke="#fde68a" strokeWidth="5" strokeLinecap="round" opacity="0.8">
          <line x1="60"  y1="870" x2="80"  y2="840"/>
          <line x1="80"  y1="840" x2="100" y2="870"/>
          <line x1="100" y1="870" x2="120" y2="840"/>
        </g>
        {/* Curly swirl bottom-left */}
        <path d="M20 870 Q40 850 50 870 Q60 890 40 895 Q25 900 20 885" stroke="#ddd6fe" strokeWidth="2" fill="none" strokeLinecap="round"/>
        <path d="M18 880 Q12 895 18 900" stroke="#ddd6fe" strokeWidth="2" fill="none" strokeLinecap="round"/>

        {/* ── BOTTOM RIGHT cluster ── */}
        {/* Mint blob bottom-right */}
        <ellipse cx="1380" cy="830" rx="115" ry="120" fill="#b8ede0" opacity="0.5" transform="rotate(-20 1380 830)"/>
        {/* Purple dots scatter */}
        {[[1350,760],[1370,780],[1395,768],[1360,800],[1385,810],[1410,790],[1340,820]].map(([x,y],i)=>(
          <circle key={`brd${i}`} cx={x} cy={y} r={i%2===0?4:3} fill="#a78bfa" opacity="0.65"/>
        ))}
        {/* Snowflake on mint blob */}
        <g transform="translate(1385,835)" stroke="white" strokeWidth="2.5" opacity="0.8">
          <line x1="-11" y1="0" x2="11" y2="0"/><line x1="0" y1="-11" x2="0" y2="11"/>
          <line x1="-7" y1="-7" x2="7" y2="7"/><line x1="7" y1="-7" x2="-7" y2="7"/>
        </g>
        {/* Pink flower bottom-right */}
        <g transform="translate(1310,880)" opacity="0.75">
          <ellipse cx="0" cy="-15" rx="8" ry="15" fill="#f9a8d4" transform="rotate(0)"/>
          <ellipse cx="0" cy="-15" rx="8" ry="15" fill="#f9a8d4" transform="rotate(45)"/>
          <ellipse cx="0" cy="-15" rx="8" ry="15" fill="#f9a8d4" transform="rotate(90)"/>
          <ellipse cx="0" cy="-15" rx="8" ry="15" fill="#f9a8d4" transform="rotate(135)"/>
          <ellipse cx="0" cy="-15" rx="8" ry="15" fill="#f9a8d4" transform="rotate(180)"/>
          <ellipse cx="0" cy="-15" rx="8" ry="15" fill="#f9a8d4" transform="rotate(225)"/>
          <ellipse cx="0" cy="-15" rx="8" ry="15" fill="#f9a8d4" transform="rotate(270)"/>
          <ellipse cx="0" cy="-15" rx="8" ry="15" fill="#f9a8d4" transform="rotate(315)"/>
          <circle cx="0" cy="0" r="7" fill="#fb7185"/>
        </g>
        {/* Curly line bottom-right */}
        <path d="M1430 780 Q1445 800 1435 820 Q1425 840 1440 855" stroke="#b8ede0" strokeWidth="2" fill="none" strokeLinecap="round"/>

        {/* ── SIDE ACCENTS ── */}
        {/* Left mid leaf sprig */}
        <g transform="translate(15, 460)" opacity="0.35">
          <path d="M0 40 Q-15 20 0 0" stroke="#6ee7b7" strokeWidth="2" fill="none"/>
          <ellipse cx="-8" cy="20" rx="10" ry="6" fill="#6ee7b7" transform="rotate(-30 -8 20)"/>
          <ellipse cx="-14" cy="10" rx="9" ry="5" fill="#a7f3d0" transform="rotate(-50 -14 10)"/>
        </g>
        {/* Right mid tiny dots */}
        {[[1425,420],[1435,440],[1420,455],[1438,465]].map(([x,y],i)=>(
          <circle key={`rm${i}`} cx={x} cy={y} r="3.5" fill="#c4b5fd" opacity="0.45"/>
        ))}

        {/* ── SUBTLE CENTRE WASH ── */}
        <ellipse cx="720" cy="450" rx="500" ry="380" fill="#fdf4ff" opacity="0.18"/>
      </svg>

      {/* Extra soft colour wash on top for depth */}
      <div style={{
        position:'fixed', inset:0, zIndex:0, pointerEvents:'none',
        background:`
          radial-gradient(ellipse 55% 45% at 5%   5%,  #b8ede022, transparent),
          radial-gradient(ellipse 50% 40% at 97%  5%,  #e8f5c822, transparent),
          radial-gradient(ellipse 55% 45% at 3%  97%,  #ddd6fe22, transparent),
          radial-gradient(ellipse 50% 40% at 97% 97%,  #b8ede022, transparent)
        `
      }} />
    </>
  )
}
