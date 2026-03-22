import { useState } from 'react'
import { PCard, CardHeader, CardBody, Input, AddButton, EmptyState, LogButton, SectionEyebrow } from './UI'
import { useToast } from '../hooks/useToast'

function SliderRow({ label, value, onChange, c1, c2 }) {
  const pct = ((value - 1) / 9) * 100
  return (
    <div style={{ marginBottom:16 }}>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:6 }}>
        <span style={{ fontSize:13, color:'var(--text)' }}>{label}</span>
        <span style={{ fontSize:13, fontWeight:500, color:'var(--lav4)' }}>{value}</span>
      </div>
      <input type="range" min="1" max="10" step="1" value={value}
        onChange={e => onChange(parseInt(e.target.value))}
        style={{ background:`linear-gradient(90deg,${c1} ${pct}%,var(--lav2) ${pct}%)` }}
      />
    </div>
  )
}

export default function HealthTab({ state, setWater, addFood, deleteFood, logSSE }) {
  const toast = useToast()
  const [foodName, setFoodName] = useState('')
  const [foodCal, setFoodCal]   = useState('')
  const [foodProt, setFoodProt] = useState('')
  const [foodCarb, setFoodCarb] = useState('')
  const [sleepQ,  setSleepQ]    = useState(5)
  const [stressQ, setStressQ]   = useState(5)
  const [energyQ, setEnergyQ]   = useState(5)
  const [sleepHrs, setSleepHrs] = useState('')

  const cW = (d) => {
    const next = Math.max(0, Math.min(8, state.water + d))
    setWater(next)
    if (next >= 8) toast('Hydration goal complete! 💧')
  }

  const handleAddFood = () => {
    if (!foodName.trim()) return
    addFood({ name:foodName.trim(), cal:parseInt(foodCal)||0, prot:parseInt(foodProt)||0, carb:parseInt(foodCarb)||0 })
    setFoodName(''); setFoodCal(''); setFoodProt(''); setFoodCarb('')
    toast('Meal logged! 🍽')
  }

  const handleLogSSE = () => {
    logSSE({ sleep:sleepQ, stress:stressQ, energy:energyQ, hours:sleepHrs||'–' })
    setSleepHrs('')
    toast('Wellness logged ✦')
  }

  const totCal  = state.food.reduce((a,f)=>a+f.cal,0)
  const totProt = state.food.reduce((a,f)=>a+f.prot,0)
  const totCarb = state.food.reduce((a,f)=>a+f.carb,0)

  return (
    <div className="health-grid">
      {/* Water */}
      <PCard>
        <CardHeader icon="💧" bg="var(--mint3)" title="hydration" sub="goal: 8 glasses / day" />
        <CardBody>
          <div style={{ textAlign:'center', padding:'8px 0 16px' }}>
            <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:64, fontWeight:300, color:'var(--text)', lineHeight:1 }}>{state.water}</div>
            <div style={{ fontSize:13, color:'var(--muted)', fontWeight:300, marginTop:4 }}>of 8 glasses today</div>
          </div>
          <div style={{ display:'flex', flexWrap:'wrap', gap:6, justifyContent:'center', marginBottom:16 }}>
            {Array.from({length:8},(_,i)=>(
              <svg key={i} onClick={() => setWater(state.water===i+1?i:i+1)}
                viewBox="0 0 38 46" xmlns="http://www.w3.org/2000/svg"
                style={{ width:36, height:44, cursor:'pointer', transition:'all 0.2s', transform:i<state.water?'scale(1.08)':'scale(1)' }}>
                <path d="M19 3 C19 3 4 18 4 29 a15 15 0 0 0 30 0 C34 18 19 3 19 3Z"
                  fill={i<state.water?'#6ee7b7':'#f0fff8'} stroke={i<state.water?'#065f46':'#6ee7b7'} strokeWidth="1.5"/>
              </svg>
            ))}
          </div>
          <div style={{ display:'flex', gap:10, justifyContent:'center' }}>
            <button onClick={()=>cW(-1)} style={{ padding:'10px 22px', borderRadius:24, fontSize:13, fontWeight:500, fontFamily:"'DM Sans',sans-serif", cursor:'pointer', background:'var(--lav3)', color:'var(--lav4)', border:'1px solid var(--lav)' }}>− remove</button>
            <button onClick={()=>cW(1)}  style={{ padding:'10px 22px', borderRadius:24, fontSize:13, fontWeight:500, fontFamily:"'DM Sans',sans-serif", cursor:'pointer', background:'var(--mint4)', color:'white', border:'none' }}>+ add glass</button>
          </div>
        </CardBody>
      </PCard>

      {/* Wellness sliders */}
      <PCard>
        <CardHeader icon="🌙" bg="var(--lav3)" title="wellness log" sub="sleep · stress · energy" />
        <CardBody>
          <SliderRow label="😴 Sleep quality" value={sleepQ}  onChange={setSleepQ}  c1="var(--lav5)"  c2="var(--lav2)" />
          <SliderRow label="🧘 Stress level"  value={stressQ} onChange={setStressQ} c1="var(--pink)"  c2="var(--pink2)" />
          <SliderRow label="⚡ Energy level"  value={energyQ} onChange={setEnergyQ} c1="var(--mint)"  c2="var(--mint2)" />
          <Input type="number" step="0.5" placeholder="Hours slept (e.g. 7.5)" value={sleepHrs} onChange={setSleepHrs} style={{ marginTop:4 }} />
          <LogButton onClick={handleLogSSE}>log today's wellness ✦</LogButton>
          {state.sse.length > 0 && (
            <div style={{ marginTop:16 }}>
              <SectionEyebrow>recent entries</SectionEyebrow>
              {state.sse.slice(0,5).map(e => (
                <div key={e.id} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'9px 0', borderBottom:'1px solid rgba(196,181,253,0.12)', fontSize:13 }}>
                  <span style={{ color:'var(--muted)', fontStyle:'italic', fontFamily:"'Cormorant Garamond',serif" }}>{e.date} · {e.hours}h</span>
                  <div style={{ display:'flex', gap:4 }}>
                    {[{l:`😴${e.sleep}`,bg:'var(--lav3)',c:'var(--lav4)'},{l:`🧘${e.stress}`,bg:'var(--pink3)',c:'var(--pink4)'},{l:`⚡${e.energy}`,bg:'var(--mint3)',c:'var(--mint4)'}].map(b=>(
                      <span key={b.l} style={{ padding:'3px 10px', borderRadius:20, fontSize:11, fontWeight:500, background:b.bg, color:b.c }}>{b.l}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardBody>
      </PCard>

      {/* Food journal */}
      <PCard className="food-full">
        <CardHeader icon="🍽" bg="var(--sand)" title="food journal" />
        <CardBody>
          <div style={{ display:'flex', gap:8, marginBottom:16 }}>
            {[{label:'calories',val:totCal,bg:'linear-gradient(160deg,var(--sand),var(--warm))'},{label:'protein',val:totProt+'g',bg:'var(--lav3)'},{label:'carbs',val:totCarb+'g',bg:'var(--mint3)'}].map(m=>(
              <div key={m.label} style={{ flex:1, borderRadius:14, padding:'12px 8px', textAlign:'center', background:m.bg }}>
                <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:22, fontWeight:400, color:'var(--text)' }}>{m.val}</div>
                <div style={{ fontSize:10, fontWeight:500, color:'var(--muted)', textTransform:'uppercase', letterSpacing:'0.6px', marginTop:2 }}>{m.label}</div>
              </div>
            ))}
          </div>
          <div style={{ marginBottom:8 }}>
            <Input placeholder="Food name…" value={foodName} onChange={setFoodName} onEnter={handleAddFood} />
          </div>
          <div style={{ display:'flex', gap:6, marginBottom:12 }}>
            {[{v:foodCal,s:setFoodCal,p:'cal'},{v:foodProt,s:setFoodProt,p:'prot g'},{v:foodCarb,s:setFoodCarb,p:'carb g'}].map(f=>(
              <input key={f.p} type="number" placeholder={f.p} value={f.v} onChange={e=>f.s(e.target.value)}
                style={{ flex:1, minWidth:0, padding:'10px 8px', borderRadius:12, border:'1px solid rgba(196,181,253,0.4)', fontSize:13, fontFamily:"'DM Sans',sans-serif", background:'#fdfcff', color:'var(--text)', outline:'none' }} />
            ))}
            <AddButton onClick={handleAddFood} />
          </div>
          {state.food.length === 0
            ? <EmptyState>No meals logged yet…</EmptyState>
            : state.food.map(f=>(
              <div key={f.id} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'10px 0', borderBottom:'1px solid rgba(196,181,253,0.12)' }}>
                <div>
                  <div style={{ fontSize:14, fontWeight:500, color:'var(--text)' }}>{f.name}</div>
                  <div style={{ fontSize:12, color:'var(--muted)', marginTop:1 }}>{f.cal} cal · {f.prot}g prot · {f.carb}g carb</div>
                </div>
                <button onClick={()=>deleteFood(f.id)} style={{ background:'none', border:'none', cursor:'pointer', color:'var(--soft)', fontSize:18, padding:0 }}>×</button>
              </div>
            ))
          }
        </CardBody>
      </PCard>

      <style>{`
        .health-grid { display:grid; gap:16px; grid-template-columns:1fr; }
        @media(min-width:768px)  { .health-grid { grid-template-columns:1fr 1fr; } .food-full { grid-column: 1 / -1; } }
        @media(min-width:1024px) { .health-grid { grid-template-columns:1fr 1fr 1fr; } .food-full { grid-column: 1 / -1; } }
      `}</style>
    </div>
  )
}
