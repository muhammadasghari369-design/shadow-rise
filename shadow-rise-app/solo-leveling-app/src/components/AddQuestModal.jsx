import { useState } from 'react'

const ICONS = ["💪","🏋️","🦵","🏃","🔥","🌀","⚡","🗡️","🛡️","💎","🌙","⭐","🏹","💀","👁️","🦅","🤸","🚴","🪢","☝️","✈️","⚖️","🔄","🏅","🥈","⬇️","💺","🚩","🐉","🔝","🔋"]

export function AddQuestModal({ onAdd, onClose }) {
  const [title, setTitle] = useState('')
  const [type, setType] = useState('counter')
  const [target, setTarget] = useState(20)
  const [xp, setXp] = useState(50)
  const [icon, setIcon] = useState('⚡')

  const penalty = Math.round(Number(xp) * 0.6)

  const handleAdd = () => {
    if (!title.trim()) return
    onAdd({ title: title.trim(), type, target: Number(target), xp: Number(xp), penalty, icon })
    onClose()
  }

  return (
    <div style={{ position: 'fixed', inset: 0, background: '#000000cc', zIndex: 200, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', backdropFilter: 'blur(6px)' }}>
      <div style={{
        background: 'linear-gradient(170deg, #07101f, #0d1e38)',
        border: '1px solid #1e4d8c', borderRadius: '20px 20px 0 0',
        padding: '24px 20px 40px', width: '100%', maxWidth: 440,
        animation: 'slideInUp 0.3s ease',
      }}>
        {/* Handle bar */}
        <div style={{ width: 40, height: 4, background: '#1e3a6e', borderRadius: 2, margin: '0 auto 20px' }} />

        <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 14, fontWeight: 900, color: '#4fc3f7', marginBottom: 18, letterSpacing: 3 }}>+ NEUE QUEST</div>

        <input
          placeholder="Quest Titel eingeben..." value={title}
          onChange={e => setTitle(e.target.value)}
          style={{ width: '100%', background: '#0a1525', border: '1px solid #1e3a6e', borderRadius: 9, padding: '11px 14px', color: '#c9d6e8', fontFamily: "'Rajdhani', sans-serif", fontSize: 15, marginBottom: 12, outline: 'none' }}
        />

        {/* Type */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
          {[['counter', '⚡ ZÄHLER'], ['timer', '⏱ TIMER']].map(([t, label]) => (
            <button key={t} onClick={() => setType(t)} style={{
              flex: 1, background: type === t ? 'linear-gradient(90deg, #1a4fd6, #2196f3)' : '#0a1525',
              border: type === t ? 'none' : '1px solid #1e3a6e', borderRadius: 9,
              padding: '10px', color: type === t ? '#fff' : '#3a6fa8',
              fontFamily: "'Orbitron', sans-serif", fontWeight: 700, fontSize: 11,
              cursor: 'pointer', letterSpacing: 1, boxShadow: type === t ? '0 0 12px #1a4fd655' : 'none',
            }}>{label}</button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 10, color: '#3a6fa8', marginBottom: 4, letterSpacing: 1 }}>{type === 'counter' ? 'ZIEL (Wiederholungen)' : 'ZIEL (Sekunden)'}</div>
            <input type="number" value={target} onChange={e => setTarget(e.target.value)}
              style={{ width: '100%', background: '#0a1525', border: '1px solid #1e3a6e', borderRadius: 9, padding: '10px', color: '#4fc3f7', fontFamily: "'Rajdhani', sans-serif", fontSize: 15, outline: 'none', textAlign: 'center' }} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 10, color: '#3a6fa8', marginBottom: 4, letterSpacing: 1 }}>XP BELOHNUNG</div>
            <input type="number" value={xp} onChange={e => setXp(e.target.value)}
              style={{ width: '100%', background: '#0a1525', border: '1px solid #1e3a6e', borderRadius: 9, padding: '10px', color: '#22c55e', fontFamily: "'Rajdhani', sans-serif", fontSize: 15, outline: 'none', textAlign: 'center' }} />
          </div>
        </div>

        {/* Icon */}
        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 10, color: '#3a6fa8', marginBottom: 7, letterSpacing: 1 }}>ICON WÄHLEN</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, maxHeight: 100, overflowY: 'auto' }}>
            {ICONS.map(ic => (
              <div key={ic} onClick={() => setIcon(ic)} style={{
                width: 34, height: 34, borderRadius: 7, flexShrink: 0,
                background: icon === ic ? '#1a4fd622' : '#0a1525',
                border: icon === ic ? '1px solid #4fc3f7' : '1px solid #1a2a45',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 17, cursor: 'pointer', transition: 'all 0.15s',
              }}>{ic}</div>
            ))}
          </div>
        </div>

        {/* Penalty hint */}
        <div style={{ fontSize: 11, color: '#7f1d1d', marginBottom: 16, letterSpacing: 1, background: '#1a000022', borderRadius: 7, padding: '8px 12px', border: '1px solid #7f1d1d22' }}>
          ⚠ Strafe bei Nichterfüllung: <strong style={{ color: '#fca5a5' }}>-{penalty} XP</strong>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={onClose} style={{ flex: 1, background: 'transparent', border: '1px solid #1a3a6a', borderRadius: 9, padding: '12px', color: '#3a6fa8', fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 14, cursor: 'pointer' }}>ABBRECHEN</button>
          <button onClick={handleAdd} style={{ flex: 2, background: 'linear-gradient(90deg, #1a4fd6, #2196f3)', border: 'none', borderRadius: 9, padding: '12px', color: '#fff', fontFamily: "'Orbitron', sans-serif", fontWeight: 700, fontSize: 13, cursor: 'pointer', boxShadow: '0 0 16px #1a4fd655', letterSpacing: 1 }}>QUEST ERSTELLEN</button>
        </div>
      </div>
    </div>
  )
}
