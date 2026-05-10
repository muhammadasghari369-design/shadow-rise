import { RANKS, getRankIdx, getXpInCurrentRank, getXpRangeForRank, getXpForNextRank, MAX_HP } from '../utils/gameData.js'

export function XPBar({ xp }) {
  const idx = getRankIdx(xp)
  const rank = RANKS[idx]
  const next = getXpForNextRank(xp)
  const inRank = getXpInCurrentRank(xp)
  const { range } = getXpRangeForRank(idx)
  const pct = next ? Math.min((inRank / range) * 100, 100) : 100

  return (
    <div style={{ marginTop: 6 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
        <span style={{ fontSize: 10, color: '#3a6fa8', letterSpacing: 2 }}>ERFAHRUNG</span>
        <span style={{ fontSize: 10, color: rank.color, fontWeight: 700 }}>
          {next ? `${inRank.toLocaleString()} / ${range.toLocaleString()} XP` : '✦ MAX'}
        </span>
      </div>
      <div style={{ height: 7, background: '#0a0a1a', borderRadius: 4, border: `1px solid ${rank.color}33`, overflow: 'hidden' }}>
        <div style={{
          height: '100%', width: `${pct}%`,
          background: `linear-gradient(90deg, ${rank.color}66, ${rank.color})`,
          borderRadius: 4, transition: 'width 0.8s cubic-bezier(.4,2,.6,1)',
          boxShadow: `0 0 10px ${rank.color}88`,
          position: 'relative',
        }}>
          <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 20, background: 'linear-gradient(90deg, transparent, #ffffff22)', borderRadius: '0 4px 4px 0' }} />
        </div>
      </div>
    </div>
  )
}

export function HPBar({ hp }) {
  const pct = (hp / MAX_HP) * 100
  const color = hp > 60 ? '#22c55e' : hp > 30 ? '#f59e0b' : '#ef4444'
  const label = hp > 60 ? 'STABIL' : hp > 30 ? 'VERLETZT' : 'KRITISCH'
  return (
    <div style={{ marginTop: 6 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
        <span style={{ fontSize: 10, color: '#3a6fa8', letterSpacing: 2 }}>LEBENSKRAFT</span>
        <span style={{ fontSize: 10, color, fontWeight: 700 }}>{hp}/{MAX_HP} · {label}</span>
      </div>
      <div style={{ height: 7, background: '#0a0a1a', borderRadius: 4, border: '1px solid #1e3a6e', overflow: 'hidden' }}>
        <div style={{
          height: '100%', width: `${pct}%`,
          background: `linear-gradient(90deg, ${color}66, ${color})`,
          borderRadius: 4, transition: 'width 0.8s cubic-bezier(.4,2,.6,1)',
          boxShadow: `0 0 10px ${color}88`,
        }} />
      </div>
    </div>
  )
}

export function Scanlines() {
  return (
    <div style={{
      position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 50,
      background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, #000a1a0a 2px, #000a1a0a 4px)',
    }} />
  )
}

export function BottomLine({ color = '#4fc3f7' }) {
  return (
    <div style={{
      position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)',
      width: '100%', maxWidth: 440, height: 2,
      background: `linear-gradient(90deg, transparent, ${color}88, ${color}, ${color}88, transparent)`,
      pointerEvents: 'none', zIndex: 10,
    }} />
  )
}

export function SectionLabel({ children }) {
  return (
    <div style={{ fontSize: 10, color: '#1e4d8c', letterSpacing: 3, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
      <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, #1e4d8c44, transparent)' }} />
      {children}
      <div style={{ flex: 1, height: 1, background: 'linear-gradient(270deg, #1e4d8c44, transparent)' }} />
    </div>
  )
}
