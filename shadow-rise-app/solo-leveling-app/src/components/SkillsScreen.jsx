import { useState } from 'react'
import { ALL_SKILLS, RANKS, getRankIdx } from '../utils/gameData.js'
import { SectionLabel } from './UI.jsx'

export function SkillsScreen({ xp, skills, onUnlock, onClose }) {
  const rankIdx = getRankIdx(xp)
  const [filter, setFilter] = useState('Alle')
  const [unlocking, setUnlocking] = useState(null)
  const cats = ['Alle', 'Calisthenics', 'Kraft', 'Ausdauer']

  const filtered = filter === 'Alle' ? ALL_SKILLS : ALL_SKILLS.filter(s => s.category === filter)
  const unlockedCount = ALL_SKILLS.filter(s => skills?.[s.id]).length

  const handleUnlock = (skill) => {
    setUnlocking(skill.id)
    setTimeout(() => {
      onUnlock(skill)
      setUnlocking(null)
    }, 400)
  }

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 150, background: '#000000f0', backdropFilter: 'blur(8px)', overflowY: 'auto', animation: 'slideInUp 0.3s ease' }}>
      <div style={{ maxWidth: 440, margin: '0 auto', padding: '20px 16px 80px' }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
          <button onClick={onClose} style={{ background: 'transparent', border: '1px solid #1a2a45', borderRadius: 8, padding: '8px 12px', color: '#3a6fa8', fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 13, cursor: 'pointer', letterSpacing: 1 }}>← ZURÜCK</button>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 14, fontWeight: 900, color: '#c9d6e8', letterSpacing: 2 }}>SKILL BAUM</div>
            <div style={{ fontSize: 10, color: '#3a6fa8', letterSpacing: 1 }}>{unlockedCount} / {ALL_SKILLS.length} freigeschaltet</div>
          </div>
        </div>

        {/* Progress overview */}
        <div style={{ background: '#07101f', border: '1px solid #1a2a45', borderRadius: 12, padding: '14px', marginBottom: 16 }}>
          <div style={{ height: 6, background: '#0a1525', borderRadius: 3, overflow: 'hidden', marginBottom: 8 }}>
            <div style={{ height: '100%', width: `${(unlockedCount / ALL_SKILLS.length) * 100}%`, background: 'linear-gradient(90deg, #7c3aed, #a78bfa)', borderRadius: 3, boxShadow: '0 0 8px #a78bfa88', transition: 'width 0.8s ease' }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: '#3a6fa8' }}>
            <span>Fortschritt</span>
            <span style={{ color: '#a78bfa' }}>{Math.round((unlockedCount / ALL_SKILLS.length) * 100)}%</span>
          </div>
        </div>

        {/* Category filter */}
        <div style={{ display: 'flex', gap: 7, marginBottom: 18, overflowX: 'auto', paddingBottom: 2 }}>
          {cats.map(c => (
            <button key={c} onClick={() => setFilter(c)} style={{
              flexShrink: 0,
              background: filter === c ? 'linear-gradient(90deg, #7c3aed, #a78bfa)' : '#0a1525',
              border: filter === c ? 'none' : '1px solid #1a2a45',
              borderRadius: 8, padding: '7px 14px',
              color: filter === c ? '#fff' : '#3a6fa8',
              fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 12,
              cursor: 'pointer', letterSpacing: 1,
              boxShadow: filter === c ? '0 0 10px #a78bfa44' : 'none',
            }}>{c}</button>
          ))}
        </div>

        {/* Skills */}
        {filtered.map(skill => {
          const isUnlocked = !!(skills?.[skill.id])
          const canUnlock = rankIdx >= skill.rankReq && !isUnlocked
          const locked = rankIdx < skill.rankReq
          const reqRank = RANKS[skill.rankReq]
          const isUnlocking = unlocking === skill.id

          return (
            <div key={skill.id} style={{
              background: isUnlocked
                ? 'linear-gradient(120deg, #0d1a2e, #12253a)'
                : locked ? '#07101f' : 'linear-gradient(120deg, #08101e, #0d1629)',
              border: isUnlocked ? '1px solid #1e4d8c' : canUnlock ? '1px solid #4d1e8c44' : '1px solid #1a2a45',
              borderRadius: 12, padding: '14px', marginBottom: 10,
              opacity: locked ? 0.55 : 1, transition: 'all 0.35s',
              boxShadow: isUnlocked ? '0 0 18px #1a4fd618' : canUnlock ? '0 0 14px #a78bfa11' : 'none',
              transform: isUnlocking ? 'scale(0.97)' : 'scale(1)',
            }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                <div style={{
                  width: 46, height: 46, borderRadius: 10, flexShrink: 0,
                  background: isUnlocked ? '#1a4fd622' : locked ? '#0a1525' : '#0a0a1a',
                  border: `1px solid ${isUnlocked ? '#1e4d8c' : locked ? '#1a2a45' : '#a78bfa33'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 22,
                }}>
                  {locked ? '🔒' : skill.icon}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 15, color: isUnlocked ? '#7ec8f7' : locked ? '#3a6fa8' : '#c9d6e8', marginBottom: 2 }}>
                    {skill.name}
                  </div>
                  <div style={{ fontSize: 10, color: '#3a6fa8', marginBottom: 5, letterSpacing: 1 }}>{skill.category}</div>
                  <div style={{ fontSize: 11, color: locked ? '#1e3a6e' : '#7a9cb8', lineHeight: 1.5 }}>{skill.desc}</div>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
                <div style={{ display: 'flex', gap: 7 }}>
                  <span style={{
                    fontSize: 10, color: reqRank.color,
                    background: `${reqRank.color}1a`, padding: '3px 8px',
                    borderRadius: 5, fontFamily: "'Orbitron', sans-serif", fontWeight: 700, letterSpacing: 1
                  }}>
                    Rang {reqRank.name}
                  </span>
                  <span style={{ fontSize: 10, color: '#22c55e', background: '#22c55e1a', padding: '3px 8px', borderRadius: 5, fontFamily: "'Rajdhani', sans-serif", fontWeight: 700 }}>
                    +{skill.xpReward} XP
                  </span>
                </div>

                {isUnlocked && (
                  <span style={{ fontSize: 11, color: '#4fc3f7', fontFamily: "'Orbitron', sans-serif", fontWeight: 700, letterSpacing: 2 }}>✦ FREI</span>
                )}
                {canUnlock && (
                  <button onClick={() => handleUnlock(skill)} style={{
                    background: 'linear-gradient(90deg, #4c1d95, #7c3aed)',
                    border: 'none', borderRadius: 8, padding: '7px 14px',
                    color: '#fff', fontFamily: "'Orbitron', sans-serif", fontWeight: 700,
                    fontSize: 11, cursor: 'pointer', letterSpacing: 1,
                    boxShadow: '0 0 12px #a78bfa44',
                  }}>FREISCHALTEN</button>
                )}
                {locked && (
                  <span style={{ fontSize: 10, color: '#1e3a6e', letterSpacing: 1 }}>Rang {reqRank.name} nötig</span>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
