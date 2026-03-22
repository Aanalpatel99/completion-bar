import { useState } from 'react'
import { PCard, CardHeader, CardBody, Input, AddButton, EmptyState } from './UI'
import { useToast } from '../hooks/useToast'

const TABS = [
  { id:'up', label:'✨ Uplift',  activeStyle:{ background:'var(--mint3)', color:'var(--mint4)', borderColor:'var(--mint2)' }, chipStyle:{ background:'var(--mint3)', color:'var(--mint4)' } },
  { id:'dr', label:'🌀 Drain',   activeStyle:{ background:'var(--pink3)', color:'var(--pink4)', borderColor:'var(--pink2)' }, chipStyle:{ background:'var(--pink3)', color:'var(--pink4)' } },
  { id:'ex', label:'💸 Expense', activeStyle:{ background:'var(--lav3)',  color:'var(--lav4)',  borderColor:'var(--lav2)'  }, chipStyle:{ background:'var(--lav3)',  color:'var(--lav4)'  } },
]

function AnalysisPanel({ tab, setTab, state, addAnalysis, deleteAnalysis }) {
  const [text, setText] = useState('')
  const [expAmt, setExpAmt] = useState('')
  const toast = useToast()
  const current = TABS.find(t => t.id === tab)
  const items = state.analysis[tab]

  const handleAdd = () => {
    if (!text.trim()) return
    const item = { text: text.trim() }
    if (tab === 'ex') item.amount = parseFloat(expAmt) || 0
    addAnalysis(tab, item)
    setText(''); setExpAmt('')
    toast('Added ✦')
  }

  const total = state.analysis.ex.reduce((a,i) => a + (i.amount||0), 0)

  return (
    <PCard>
      <CardHeader icon="🪞" bg="var(--pink3)" title="daily reflection" sub="what shaped your day?" />
      <CardBody>
        <div style={{ display:'flex', gap:6, marginBottom:14 }}>
          {TABS.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              flex:1, padding:'8px 6px', borderRadius:12, fontSize:12, fontWeight:500,
              cursor:'pointer', fontFamily:"'DM Sans',sans-serif", textAlign:'center', transition:'all 0.2s',
              ...(tab === t.id
                ? { border:`1px solid ${t.activeStyle.borderColor}`, ...t.activeStyle }
                : { border:'1px solid rgba(196,181,253,0.35)', background:'transparent', color:'var(--muted)' })
            }}>{t.label}</button>
          ))}
        </div>
        {items.length === 0
          ? <EmptyState>Nothing added yet…</EmptyState>
          : items.map(item => (
            <div key={item.id} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'10px 14px', borderRadius:14, marginBottom:8, fontSize:14, transition:'all 0.2s', ...current.chipStyle }}>
              <span>{item.text}{item.amount !== undefined && <span style={{ opacity:0.6, fontSize:12, marginLeft:8 }}>${item.amount.toFixed(2)}</span>}</span>
              <button onClick={() => deleteAnalysis(tab, item.id)} style={{ background:'none', border:'none', cursor:'pointer', opacity:0.45, fontSize:15, padding:0 }}>×</button>
            </div>
          ))
        }
        <div style={{ display:'flex', gap:8, marginTop:10 }}>
          <Input placeholder="Add entry…" value={text} onChange={setText} onEnter={handleAdd} />
          {tab === 'ex' && (
            <input type="number" placeholder="$" value={expAmt} onChange={e=>setExpAmt(e.target.value)}
              style={{ width:64, flexShrink:0, padding:'10px 8px', borderRadius:12, border:'1px solid rgba(196,181,253,0.4)', fontSize:13, fontFamily:"'DM Sans',sans-serif", background:'#fdfcff', color:'var(--text)', outline:'none' }} />
          )}
          <AddButton onClick={handleAdd} />
        </div>
        {tab === 'ex' && state.analysis.ex.length > 0 && (
          <div style={{ marginTop:12, padding:'12px 16px', borderRadius:14, background:'var(--lav3)', border:'1px solid var(--lav2)', fontFamily:"'Cormorant Garamond',serif", fontSize:18, color:'var(--lav4)', textAlign:'center', fontStyle:'italic' }}>
            total: ${total.toFixed(2)}
          </div>
        )}
      </CardBody>
    </PCard>
  )
}

function SummaryCard({ state }) {
  const allUplift  = state.analysis.up
  const allDrain   = state.analysis.dr
  const allExpense = state.analysis.ex
  const total = allExpense.reduce((a,i)=>a+(i.amount||0),0)

  return (
    <PCard>
      <CardHeader icon="📋" bg="var(--lav3)" title="summary" sub="today at a glance" />
      <CardBody>
        <div style={{ marginBottom:16 }}>
          <div style={{ fontSize:11, fontWeight:500, letterSpacing:'1.5px', textTransform:'uppercase', color:'var(--mint4)', marginBottom:8 }}>uplifts ({allUplift.length})</div>
          {allUplift.length === 0 ? <div style={{ fontSize:13, color:'var(--soft)', fontStyle:'italic' }}>None added yet</div>
            : allUplift.slice(0,3).map(i=><div key={i.id} style={{ fontSize:13, color:'var(--text)', padding:'4px 0', borderBottom:'1px solid rgba(196,181,253,0.1)' }}>✨ {i.text}</div>)}
        </div>
        <div style={{ marginBottom:16 }}>
          <div style={{ fontSize:11, fontWeight:500, letterSpacing:'1.5px', textTransform:'uppercase', color:'var(--pink4)', marginBottom:8 }}>drains ({allDrain.length})</div>
          {allDrain.length === 0 ? <div style={{ fontSize:13, color:'var(--soft)', fontStyle:'italic' }}>None added yet</div>
            : allDrain.slice(0,3).map(i=><div key={i.id} style={{ fontSize:13, color:'var(--text)', padding:'4px 0', borderBottom:'1px solid rgba(196,181,253,0.1)' }}>🌀 {i.text}</div>)}
        </div>
        {allExpense.length > 0 && (
          <div style={{ padding:'12px 14px', borderRadius:14, background:'var(--lav3)', border:'1px solid var(--lav2)' }}>
            <div style={{ fontSize:11, fontWeight:500, letterSpacing:'1.5px', textTransform:'uppercase', color:'var(--lav4)', marginBottom:4 }}>expenses</div>
            <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:22, color:'var(--lav4)' }}>${total.toFixed(2)}</div>
          </div>
        )}
      </CardBody>
    </PCard>
  )
}

export default function AnalysisTab({ state, addAnalysis, deleteAnalysis }) {
  const [tab, setTab] = useState('up')
  return (
    <div className="analysis-grid">
      <AnalysisPanel tab={tab} setTab={setTab} state={state} addAnalysis={addAnalysis} deleteAnalysis={deleteAnalysis} />
      <SummaryCard state={state} />
      <style>{`
        .analysis-grid { display:grid; gap:16px; grid-template-columns:1fr; }
        @media(min-width:768px)  { .analysis-grid { grid-template-columns:1fr 1fr; } }
        @media(min-width:1024px) { .analysis-grid { grid-template-columns:3fr 2fr; } }
      `}</style>
    </div>
  )
}
