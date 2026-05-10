import { useState, useEffect, useRef } from 'react'
import { fmtTime } from '../utils/gameData.js'

function QuestShell({ done, children }) {
  return (
    <div style={{
      background: done
        ? 'linear-gradient(120deg, #0d1a2e, #12253a)'
        : 'linear-gradient(120deg, #08101e, #0d1629)',
      border: done ? '1px solid #1e4d8c' : '1px solid #1a2a45',
      borderRadius: 12, padding: '13px 13px 11px', marginBottom: 9,
      boxShadow: done ? '0 0 20px #1a4fd618' : 'none',
      transition: 'all 0.3s', position: 'relative',
    }}>
      {done && <div style={{ position: 'absolute', inset: 0, borderRadius: 12, background: 'linear-gradient(120deg, transparent 60%, #1a4fd608)', pointerEvents: 'none' }} />}
      {children}
    </div>
  )
}

function ProgressBar({ pct, done, running }) {
  const bg = done
    ? 'linear-gradient(90deg, #1a4fd6, #4fc3f7)'
    : running
      ? 'linear-gradient(90deg, #b45309, #f59e0b)'
      : 'linear-gradient(90deg, #1a3a6a, #1e4d8c)'
  return (
    <div style={{ height: 5, background: '#0a1525', borderRadius: 3, overflow: 'hidden', marginBottom: 8, border: '1px solid #1a2a4555' }}>
      <div style={{
        height: '100%', width: `${pct}%`, background: bg, borderRadius: 3,
        transition: 'width 0.35s ease',
        boxShadow: done ? '0 0 6px #4fc3f7' : running ? '0 0 6px #f59e0b' : 'none',
      }} />
    </div>
  )
}

export function CounterQuest({ quest, progress, onUpdate, done }) {
  const [input, setInput] = useState('')
  const [tapped, setTapped] = useState(false)
  const count = progress || 0
  const pct = Math.min((count / quest.target) * 100, 100)

  const tap = () => {
    if (done) return
    setTapped(true)
    setTimeout(() => setTapped(false), 150)
    onUpdate(Math.min(count + 1, quest.target))
  }
  const setManual = () => {
    const v = parseInt(input)
    if (!isNaN(v) && v >= 0) { onUpdate(Math.min(v, quest.target)); setInput('') }
  }

  return (
    <QuestShell done={done}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
        <span style={{ fontSize: 20, flexShrink: 0 }}>{quest.icon}</span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 14, color: done ? '#7ec8f7' : '#c9d6e8', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {quest.title}
          </div>
          <div style={{ fontSize: 10, color: '#3a6fa8', letterSpacing: 1 }}>
            ZÄHLER · +{quest.xp} XP · <span style={{ color: '#7f1d1d' }}>-{quest.penalty} Strafe</span>
          </div>
        </div>
        <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 17, fontWeight: 900, color: done ? '#4fc3f7' : '#c9d6e8', flexShrink: 0 }}>
          {count}<span style={{ fontSize: 11, color: '#3a6fa8' }}>/{quest.target}</span>
        </div>
      </div>
      <ProgressBar pct={pct} done={done} />
      {!done ? (
        <div style={{ display: 'flex', gap: 6 }}>
          <button
            onClick={tap}
            style={{
              flex: 1, background: tapped ? 'linear-gradient(90deg, #1a4fd6, #2196f3)' : 'linear-gradient(90deg, #0d1e38, #0f2545)',
              border: '1px solid #1e4d8c', borderRadius: 7, padding: '9px',
              color: '#4fc3f7', fontFamily: "'Rajdhani', sans-serif", fontWeight: 900,
              fontSize: 13, cursor: 'pointer', letterSpacing: 1,
              transition: 'all 0.15s', transform: tapped ? 'scale(0.95)' : 'scale(1)',
            }}>
            + 1 TAP
          </button>
          <input
            type="number" placeholder="###" value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && setManual()}
            style={{
              width: 58, background: '#0a1525', border: '1px solid #1e3a6e',
              borderRadius: 7, padding: '9px 6px', color: '#c9d6e8',
              fontFamily: "'Rajdhani', sans-serif", fontSize: 13, outline: 'none', textAlign: 'center',
            }}
          />
          <button onClick={setManual} style={{
            background: '#0a1525', border: '1px solid #1e3a6e', borderRadius: 7,
            padding: '9px 10px', color: '#3a6fa8',
            fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 12, cursor: 'pointer',
          }}>SET</button>
        </div>
      ) : (
        <div style={{ textAlign: 'center', color: '#4fc3f7', fontFamily: "'Orbitron', sans-serif", fontWeight: 700, fontSize: 11, letterSpacing: 3 }}>✦ ABGESCHLOSSEN ✦</div>
      )}
    </QuestShell>
  )
}

export function TimerQuest({ quest, progress, onUpdate, done }) {
  const [running, setRunning] = useState(false)
  const intervalRef = useRef(null)
  const elapsed = progress || 0
  const remaining = Math.max(quest.target - elapsed, 0)
  const pct = Math.min((elapsed / quest.target) * 100, 100)

  useEffect(() => {
    if (running && !done) {
      intervalRef.current = setInterval(() => {
        onUpdate(prev => {
          const next = (prev || 0) + 1
          if (next >= quest.target) { setRunning(false); clearInterval(intervalRef.current) }
          return next
        })
      }, 1000)
    } else { clearInterval(intervalRef.current) }
    return () => clearInterval(intervalRef.current)
  }, [running, done, quest.target])

  const reset = () => { setRunning(false); onUpdate(0) }

  return (
    <QuestShell done={done}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
        <span style={{ fontSize: 20, flexShrink: 0 }}>{quest.icon}</span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 14, color: done ? '#7ec8f7' : '#c9d6e8', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {quest.title}
          </div>
          <div style={{ fontSize: 10, color: '#3a6fa8', letterSpacing: 1 }}>
            TIMER · +{quest.xp} XP · <span style={{ color: '#7f1d1d' }}>-{quest.penalty} Strafe</span>
          </div>
        </div>
        <div style={{
          fontFamily: "'Orbitron', sans-serif", fontSize: 19, fontWeight: 900,
          color: done ? '#4fc3f7' : running ? '#f59e0b' : '#c9d6e8',
          animation: running ? 'timerPulse 1s infinite' : 'none', flexShrink: 0,
        }}>
          {fmtTime(remaining)}
        </div>
      </div>
      <ProgressBar pct={pct} done={done} running={running} />
      {!done ? (
        <div style={{ display: 'flex', gap: 6 }}>
          <button onClick={() => setRunning(r => !r)} style={{
            flex: 1,
            background: running ? 'linear-gradient(90deg, #7c1d1d, #991b1b)' : 'linear-gradient(90deg, #1a4fd6, #2196f3)',
            border: 'none', borderRadius: 7, padding: '9px', color: '#fff',
            fontFamily: "'Orbitron', sans-serif", fontWeight: 700, fontSize: 12, cursor: 'pointer', letterSpacing: 2,
            boxShadow: running ? '0 0 10px #ef444455' : '0 0 10px #1a4fd655',
          }}>
            {running ? '⏸ PAUSE' : elapsed > 0 ? '▶ WEITER' : '▶ START'}
          </button>
          {elapsed > 0 && !running && (
            <button onClick={reset} style={{
              background: 'transparent', border: '1px solid #1a2a45', borderRadius: 7,
              padding: '9px 12px', color: '#3a6fa8',
              fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 12, cursor: 'pointer',
            }}>RESET</button>
          )}
        </div>
      ) : (
        <div style={{ textAlign: 'center', color: '#4fc3f7', fontFamily: "'Orbitron', sans-serif", fontWeight: 700, fontSize: 11, letterSpacing: 3 }}>✦ ABGESCHLOSSEN ✦</div>
      )}
    </QuestShell>
  )
}
