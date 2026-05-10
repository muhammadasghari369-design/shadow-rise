import { RANKS, getRankIdx, getXpInCurrentRank, getXpRangeForRank } from '../utils/gameData.js'
import { HPBar, SectionLabel } from './UI.jsx'

export function RankScreen({ xp, hp, streak, history, name, onClose }) {
  const idx = getRankIdx(xp)
  const rank = RANKS[idx]
  const next = idx < RANKS.length - 1 ? RANKS[idx + 1] : null
  const inRank = getXpInCurrentRank(xp)
  const { range } = getXpRangeForRank(idx)
  const pct = next ? Math.min((inRank / range) * 100, 100) : 100
  const xpToNext = next ? next.xpNeeded - xp : 0

  // Estimated days to next rank (assuming 200xp/day avg)
  const estDays = next ? Math.ceil(xpToNext / 200) : 0

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 150, background: '#000000f0', backdropFilter: 'blur(8px)', overflowY: 'auto', animation: 'slideInUp 0.3s ease' }}>
      <div style={{ maxWidth: 440, margin: '0 auto', padding: '20px 16px 80px' }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
          <button onClick={onClose} style={{ background: 'transparent', border: '1px solid #1a2a45', borderRadius: 8, padding: '8px 12px', color: '#3a6fa8', fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 13, cursor: 'pointer', letterSpacing: 1 }}>← ZURÜCK</button>
          <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 14, fontWeight: 900, color: '#c9d6e8', letterSpacing: 2 }}>JÄGER PROFIL</div>
        </div>

        {/* Hero rank card */}
        <div style={{
          textAlign: 'center', marginBottom: 20, padding: '36px 20px 28px',
          background: `radial-gradient(ellipse at center, ${rank.glow} 0%, #071528 70%)`,
          borderRadius: 20, border: `1px solid ${rank.color}44`, position: 'relative', overflow: 'hidden',
        }}>
          {/* Animated ring */}
          <div style={{
            position: 'absolute', top: '50%', left: '50%',
            transform: 'translate(-50%, -60%)',
            width: 160, height: 160, borderRadius: '50%',
            border: `1px solid ${rank.color}22`,
            animation: 'glowPulse 3s infinite',
            '--glow': rank.glow, '--glow-wide': rank.glowWide,
          }} />

          <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 80, fontWeight: 900, color: rank.color, textShadow: `0 0 60px ${rank.color}, 0 0 120px ${rank.color}44`, lineHeight: 1, marginBottom: 10, position: 'relative' }}>
            {rank.name}
          </div>
          <div style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 18, color: rank.color, letterSpacing: 3, marginBottom: 6, fontWeight: 700 }}>{rank.title}</div>
          <div style={{ fontSize: 12, color: '#3a6fa8', letterSpacing: 1, marginBottom: 16, fontStyle: 'italic' }}>"{rank.desc}"</div>

          {/* Name */}
          <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 13, color: '#c9d6e8', letterSpacing: 2 }}>{name || 'Jäger'}</div>
          <div style={{ fontSize: 11, color: '#3a6fa8', marginTop: 4 }}>Gesamt: {xp.toLocaleString()} XP</div>

          {/* Rank dots */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 5, marginTop: 18 }}>
            {RANKS.map((r, i) => (
              <div key={r.name} style={{
                width: 26, height: 26, borderRadius: 6,
                background: i <= idx ? `${r.color}22` : '#0a1525',
                border: i === idx ? `2px solid ${r.color}` : i < idx ? `1px solid ${r.color}55` : '1px solid #1a2a45',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: "'Orbitron', sans-serif", fontSize: 8, fontWeight: 900,
                color: i <= idx ? r.color : '#1e3a6e',
                boxShadow: i === idx ? `0 0 10px ${r.color}` : 'none',
              }}>{r.name}</div>
            ))}
          </div>
        </div>

        {/* Stats row */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
          {[
            { label: 'STREAK', value: `${streak || 0}🔥`, color: streak >= 7 ? '#f59e0b' : '#c9d6e8' },
            { label: 'TAGE AKTIV', value: (history || []).length, color: '#4fc3f7' },
            { label: 'GESAMT XP', value: xp.toLocaleString(), color: rank.color },
          ].map(s => (
            <div key={s.label} style={{ flex: 1, background: '#07101f', border: '1px solid #1a2a45', borderRadius: 10, padding: '10px 8px', textAlign: 'center' }}>
              <div style={{ fontSize: 9, color: '#3a6fa8', letterSpacing: 1, marginBottom: 4 }}>{s.label}</div>
              <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 15, fontWeight: 900, color: s.color }}>{s.value}</div>
            </div>
          ))}
        </div>

        {/* XP to next rank */}
        {next && (
          <div style={{ background: '#07101f', border: '1px solid #1a2a45', borderRadius: 14, padding: '18px', marginBottom: 16 }}>
            <SectionLabel>NÄCHSTER RANG</SectionLabel>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <div>
                <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 28, fontWeight: 900, color: next.color, textShadow: `0 0 20px ${next.color}` }}>{next.name}</div>
                <div style={{ fontSize: 12, color: next.color, letterSpacing: 2 }}>{next.title}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 22, fontWeight: 900, color: '#c9d6e8' }}>{xpToNext.toLocaleString()}</div>
                <div style={{ fontSize: 10, color: '#3a6fa8', letterSpacing: 1 }}>XP FEHLEN</div>
                <div style={{ fontSize: 10, color: '#1e4d8c', marginTop: 2 }}>~{estDays} Tage</div>
              </div>
            </div>
            <div style={{ height: 12, background: '#0a0a1a', borderRadius: 6, border: `1px solid ${next.color}22`, overflow: 'hidden', marginBottom: 6 }}>
              <div style={{ height: '100%', width: `${pct}%`, background: `linear-gradient(90deg, ${rank.color}88, ${next.color})`, borderRadius: 6, transition: 'width 1s ease', boxShadow: `0 0 14px ${next.color}88` }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: '#3a6fa8' }}>
              <span>{rank.name} · {RANKS[idx].xpNeeded.toLocaleString()}</span>
              <span style={{ color: next.color, fontWeight: 700 }}>{Math.round(pct)}%</span>
              <span>{next.name} · {next.xpNeeded.toLocaleString()}</span>
            </div>
          </div>
        )}
        {!next && (
          <div style={{ background: `linear-gradient(135deg, ${rank.color}11, #071a3a)`, border: `2px solid ${rank.color}`, borderRadius: 14, padding: '20px', marginBottom: 16, textAlign: 'center', boxShadow: `0 0 40px ${rank.color}33` }}>
            <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 14, color: rank.color, fontWeight: 900, letterSpacing: 3 }}>✦ HÖCHSTER RANG ERREICHT ✦</div>
            <div style={{ fontSize: 12, color: '#3a6fa8', marginTop: 6 }}>Du bist der Schatten-Monarch. Es gibt nichts mehr zu erklimmen.</div>
          </div>
        )}

        {/* Full rank roadmap */}
        <div style={{ background: '#07101f', border: '1px solid #1a2a45', borderRadius: 14, padding: '18px', marginBottom: 16 }}>
          <SectionLabel>RANG ÜBERSICHT</SectionLabel>
          {RANKS.map((r, i) => {
            const isCurrentRank = i === idx
            const isPast = i < idx
            const rng = getXpRangeForRank(i)
            const xpHere = isPast ? rng.range : isCurrentRank ? inRank : 0
            const thisPct = rng.range ? Math.min((xpHere / rng.range) * 100, 100) : 100
            return (
              <div key={r.name} style={{
                display: 'flex', gap: 10, alignItems: 'center',
                padding: '9px 10px', borderRadius: 9, marginBottom: 5,
                background: isCurrentRank ? `${r.color}0d` : 'transparent',
                border: isCurrentRank ? `1px solid ${r.color}33` : '1px solid transparent',
              }}>
                <div style={{
                  width: 38, height: 38, borderRadius: 9, flexShrink: 0,
                  background: isPast || isCurrentRank ? `${r.color}1a` : '#0a1525',
                  border: `2px solid ${isCurrentRank ? r.color : isPast ? r.color + '55' : '#1a2a45'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: "'Orbitron', sans-serif", fontSize: 11, fontWeight: 900,
                  color: isPast || isCurrentRank ? r.color : '#1e3a6e',
                  boxShadow: isCurrentRank ? `0 0 10px ${r.color}66` : 'none',
                }}>{r.name}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 12, color: isPast || isCurrentRank ? r.color : '#3a6fa8' }}>
                      {r.title} {isCurrentRank && <span style={{ fontSize: 10, color: '#4fc3f7' }}>◀ DU</span>}
                    </span>
                    <span style={{ fontSize: 10, color: '#1e3a6e' }}>{r.xpNeeded.toLocaleString()} XP</span>
                  </div>
                  <div style={{ height: 4, background: '#0a1525', borderRadius: 2, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${isPast ? 100 : thisPct}%`, background: `${r.color}${isPast ? 'cc' : '88'}`, borderRadius: 2, transition: 'width 0.5s ease' }} />
                  </div>
                </div>
                {isPast && <span style={{ fontSize: 14, flexShrink: 0 }}>✓</span>}
              </div>
            )
          })}
        </div>

        {/* HP */}
        <div style={{ background: '#07101f', border: '1px solid #1a2a45', borderRadius: 14, padding: '18px', marginBottom: 16 }}>
          <SectionLabel>LEBENSKRAFT</SectionLabel>
          <HPBar hp={hp} />
          <div style={{ fontSize: 11, color: '#3a6fa8', marginTop: 10, letterSpacing: 1, lineHeight: 1.5 }}>
            Für jede unerfüllte Quest verlierst du täglich HP. Bei 0 HP stirbst du und verlierst zusätzlich XP. Halte deinen Streak am Leben, um HP zu regenerieren.
          </div>
        </div>

        {/* History */}
        {(history || []).length > 0 && (
          <div style={{ background: '#07101f', border: '1px solid #1a2a45', borderRadius: 14, padding: '18px' }}>
            <SectionLabel>VERLAUF (LETZTE 30 TAGE)</SectionLabel>
            <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
              {[...(history || [])].reverse().slice(0, 28).map((day, i) => {
                const pct2 = day.total > 0 ? (day.completed / day.total) * 100 : 0
                const col = pct2 === 100 ? '#22c55e' : pct2 > 50 ? '#f59e0b' : '#ef4444'
                return (
                  <div key={i} title={`${day.date}: ${day.completed}/${day.total}`} style={{
                    width: 24, height: 24, borderRadius: 4,
                    background: `${col}${pct2 === 100 ? 'cc' : pct2 > 50 ? '88' : '44'}`,
                    border: `1px solid ${col}44`,
                    fontSize: 8, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: col, fontWeight: 700,
                  }}>
                    {pct2 === 100 ? '✓' : day.completed}
                  </div>
                )
              })}
            </div>
            <div style={{ display: 'flex', gap: 12, marginTop: 10, fontSize: 10, color: '#3a6fa8' }}>
              <span style={{ color: '#22c55e' }}>■ Perfekt</span>
              <span style={{ color: '#f59e0b' }}>■ Teilweise</span>
              <span style={{ color: '#ef4444' }}>■ Versagt</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
