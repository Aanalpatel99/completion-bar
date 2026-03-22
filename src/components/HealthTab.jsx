import { useState } from 'react'
import { PCard, CardHeader, CardBody, Input, AddButton, EmptyState, LogButton, SectionEyebrow } from './UI'
import { useToast } from '../hooks/useToast'

function WaterDrop({ filled, onClick }) {
  return (
    <svg onClick={onClick} viewBox="0 0 38 46" xmlns="http://www.w3.org/2000/svg"
      style={{ width: 38, height: 46, cursor: 'pointer', transition: 'all 0.25s', transform: filled ? 'scale(1.08)' : 'scale(1)', flexShrink: 0 }}
      onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.15) translateY(-2px)'}
      onMouseLeave={e => e.currentTarget.style.transform = filled ? 'scale(1.08)' : 'scale(1)'}
    >
      <path d="M19 3 C19 3 4 18 4 29 a15 15 0 0 0 30 0 C34 18 19 3 19 3Z"
        fill={filled ? '#6ee7b7' : '#f0fff8'}
        stroke={filled ? '#065f46' : '#6ee7b7'}
        strokeWidth="1.5" />
    </svg>
  )
}

function SliderRow({ label, id, value, onChange, color1, color2 }) {
  const pct = ((value - 1) / 9) * 100
  return (
    <div style={{ marginBottom: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
        <span style={{ fontSize: 13, color: 'var(--text)' }}>{label}</span>
        <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--lav4)' }}>{value}</span>
      </div>
      <input type="range" min="1" max="10" step="1" value={value}
        onChange={e => onChange(parseInt(e.target.value))}
        style={{ width: '100%', height: 5, borderRadius: 5, outline: 'none', cursor: 'pointer', appearance: 'none', WebkitAppearance: 'none', background: `linear-gradient(90deg,${color1} ${pct}%,${color2} ${pct}%)` }}
      />
    </div>
  )
}

export default function HealthTab({ state, setWater, addFood, deleteFood, logSSE }) {
  const toast = useToast()
  const [foodName, setFoodName] = useState('')
  const [foodCal, setFoodCal] = useState('')
  const [foodProt, setFoodProt] = useState('')
  const [foodCarb, setFoodCarb] = useState('')
  const [sleepQ, setSleepQ] = useState(5)
  const [stressQ, setStressQ] = useState(5)
  const [energyQ, setEnergyQ] = useState(5)
  const [sleepHrs, setSleepHrs] = useState('')

  const handleSetWater = (n) => {
    const next = state.water === n ? n - 1 : n
    setWater(Math.max(0, next))
    if (next >= 8) toast('Hydration goal complete! 💧')
  }

  const handleAddFood = () => {
    if (!foodName.trim()) return
    addFood({ name: foodName.trim(), cal: parseInt(foodCal) || 0, prot: parseInt(foodProt) || 0, carb: parseInt(foodCarb) || 0 })
    setFoodName(''); setFoodCal(''); setFoodProt(''); setFoodCarb('')
    toast('Logged! 🍽')
  }

  const handleLogSSE = () => {
    logSSE({ sleep: sleepQ, stress: stressQ, energy: energyQ, hours: sleepHrs || '–' })
    setSleepHrs('')
    toast('Wellness logged ✦')
  }

  const totCal = state.food.reduce((a, f) => a + f.cal, 0)
  const totProt = state.food.reduce((a, f) => a + f.prot, 0)
  const totCarb = state.food.reduce((a, f) => a + f.carb, 0)

  return (
    <div style={{ padding: '0 20px', animation: 'rise 0.3s ease' }}>

      {/* WATER */}
      <PCard>
        <CardHeader icon="💧" bg="var(--mint3)" title="hydration" sub="goal: 8 glasses / day" />
        <CardBody>
          <div style={{ textAlign: 'center', padding: '8px 0 18px' }}>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 64, fontWeight: 300, color: 'var(--text)', lineHeight: 1 }}>{state.water}</div>
            <div style={{ fontSize: 13, color: 'var(--muted)', fontWeight: 300, marginTop: 4 }}>of 8 glasses today</div>
          </div>
          <div style={{ display: 'flex', gap: 7, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 16 }}>
            {Array.from({ length: 8 }, (_, i) => (
              <WaterDrop key={i} filled={i < state.water} onClick={() => handleSetWater(i + 1)} />
            ))}
          </div>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
            <button onClick={() => setWater(state.water - 1)} style={{ padding: '10px 22px', borderRadius: 24, fontSize: 13, fontWeight: 500, fontFamily: "'DM Sans',sans-serif", cursor: 'pointer', background: 'var(--lav3)', color: 'var(--lav4)', border: '1px solid var(--lav)', transition: 'all 0.2s' }}>− remove</button>
            <button onClick={() => { setWater(state.water + 1); if (state.water + 1 >= 8) toast('Hydration goal complete! 💧') }} style={{ padding: '10px 22px', borderRadius: 24, fontSize: 13, fontWeight: 500, fontFamily: "'DM Sans',sans-serif", cursor: 'pointer', background: 'var(--mint4)', color: 'white', border: 'none', transition: 'all 0.2s' }}>+ add glass</button>
          </div>
        </CardBody>
      </PCard>

      {/* FOOD */}
      <PCard>
        <CardHeader icon="🍽" bg="var(--sand)" title="food journal" />
        <CardBody>
          <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
            {[{ label: 'calories', val: totCal, bg: 'linear-gradient(160deg,var(--sand),var(--warm))' }, { label: 'protein', val: totProt + 'g', bg: 'var(--lav3)' }, { label: 'carbs', val: totCarb + 'g', bg: 'var(--mint3)' }].map(m => (
              <div key={m.label} style={{ flex: 1, borderRadius: 14, padding: '12px 8px', textAlign: 'center', background: m.bg }}>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontWeight: 400, color: 'var(--text)' }}>{m.val}</div>
                <div style={{ fontSize: 10, fontWeight: 500, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.6px', marginTop: 2 }}>{m.label}</div>
              </div>
            ))}
          </div>
          <div style={{ marginBottom: 8 }}>
            <Input placeholder="Food name…" value={foodName} onChange={setFoodName} onEnter={handleAddFood} />
          </div>
          <div style={{ display: 'flex', gap: 6, marginBottom: 12 }}>
            {[{ val: foodCal, set: setFoodCal, ph: 'cal' }, { val: foodProt, set: setFoodProt, ph: 'prot g' }, { val: foodCarb, set: setFoodCarb, ph: 'carb g' }].map(f => (
              <input key={f.ph} type="number" placeholder={f.ph} value={f.val} onChange={e => f.set(e.target.value)}
                style={{ flex: 1, minWidth: 0, padding: '10px 8px', borderRadius: 12, border: '1px solid rgba(196,181,253,0.4)', fontSize: 13, fontFamily: "'DM Sans',sans-serif", background: '#fdfcff', color: 'var(--text)', outline: 'none' }} />
            ))}
            <AddButton onClick={handleAddFood} />
          </div>
          {state.food.length === 0
            ? <EmptyState>No meals logged yet…</EmptyState>
            : state.food.map(f => (
                <div key={f.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid rgba(196,181,253,0.12)' }}>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--text)' }}>{f.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 1 }}>{f.cal} cal · {f.prot}g prot · {f.carb}g carb</div>
                  </div>
                  <button onClick={() => deleteFood(f.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--soft)', fontSize: 18, padding: 0 }}>×</button>
                </div>
              ))
          }
        </CardBody>
      </PCard>

      {/* SSE */}
      <PCard>
        <CardHeader icon="🌙" bg="var(--lav3)" title="wellness log" sub="sleep · stress · energy" />
        <CardBody>
          <SliderRow label="😴 Sleep quality" value={sleepQ} onChange={setSleepQ} color1="var(--lav5)" color2="var(--lav3)" />
          <SliderRow label="🧘 Stress level" value={stressQ} onChange={setStressQ} color1="var(--pink)" color2="var(--pink3)" />
          <SliderRow label="⚡ Energy level" value={energyQ} onChange={setEnergyQ} color1="var(--mint)" color2="var(--mint3)" />
          <Input type="number" step="0.5" placeholder="Hours slept (e.g. 7.5)" value={sleepHrs} onChange={setSleepHrs} style={{ marginTop: 4 }} />
          <LogButton onClick={handleLogSSE}>log today's wellness ✦</LogButton>

          {state.sse.length > 0 && (
            <div style={{ marginTop: 14 }}>
              <SectionEyebrow>recent entries</SectionEyebrow>
              {state.sse.slice(0, 5).map(e => (
                <div key={e.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '9px 0', borderBottom: '1px solid rgba(196,181,253,0.12)', fontSize: 13 }}>
                  <span style={{ color: 'var(--muted)', fontStyle: 'italic', fontFamily: "'Cormorant Garamond', serif" }}>{e.date} · {e.hours}h</span>
                  <div style={{ display: 'flex', gap: 4 }}>
                    {[{ label: `😴${e.sleep}`, bg: 'var(--lav3)', color: 'var(--lav4)' }, { label: `🧘${e.stress}`, bg: 'var(--pink3)', color: 'var(--pink4)' }, { label: `⚡${e.energy}`, bg: 'var(--mint3)', color: 'var(--mint4)' }].map(b => (
                      <span key={b.label} style={{ padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 500, background: b.bg, color: b.color }}>{b.label}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardBody>
      </PCard>

    </div>
  )
}
