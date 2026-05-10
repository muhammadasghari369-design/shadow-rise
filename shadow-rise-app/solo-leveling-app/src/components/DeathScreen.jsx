export function DeathScreen({ missed, penaltyXp, penaltyHp, onRevive }) {
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 300,
      background: 'radial-gradient(ellipse at center, #2a0000 0%, #0a0000 70%)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      animation: 'deathFade 0.8s ease', padding: 24,
    }}>
      {/* Particle lines */}
      {[...Array(6)].map((_, i) => (
        <div key={i} style={{
          position: 'absolute',
          top: `${15 + i * 14}%`, left: 0, right: 0, height: 1,
          background: `linear-gradient(90deg, transparent, #ef444422, transparent)`,
          animation: `shimmer ${1.5 + i * 0.3}s infinite`,
        }} />
      ))}

      <div style={{ fontSize: 72, marginBottom: 16, animation: 'skullPulse 1.5s infinite', filter: 'drop-shadow(0 0 24px #ef4444)' }}>💀</div>

      <div style={{
        fontFamily: "'Orbitron', sans-serif", fontSize: 26, fontWeight: 900,
        color: '#ef4444', letterSpacing: 6, marginBottom: 6, textAlign: 'center',
        textShadow: '0 0 40px #ef4444, 0 0 80px #ef444466',
      }}>
        DU BIST GESTORBEN
      </div>
      <div style={{ color: '#7f1d1d', fontSize: 12, letterSpacing: 3, marginBottom: 32, textAlign: 'center' }}>
        {missed} QUEST{missed !== 1 ? 'S' : ''} NICHT ERFÜLLT
      </div>

      <div style={{
        background: 'linear-gradient(135deg, #1a0000, #2a0505)',
        border: '1px solid #7f1d1d', borderRadius: 14,
        padding: '20px 36px', marginBottom: 32, textAlign: 'center',
        boxShadow: '0 0 40px #ef444422, inset 0 0 40px #ef444411',
        width: '100%', maxWidth: 280,
      }}>
        <div style={{ color: '#ef4444', fontFamily: "'Orbitron', sans-serif", fontSize: 12, fontWeight: 700, marginBottom: 14, letterSpacing: 3 }}>
          SYSTEM STRAFE
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ color: '#7f1d1d', fontSize: 13 }}>XP Verlust</span>
          <span style={{ color: '#fca5a5', fontSize: 13, fontWeight: 700 }}>−{penaltyXp} XP</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: '#7f1d1d', fontSize: 13 }}>HP Verlust</span>
          <span style={{ color: '#fca5a5', fontSize: 13, fontWeight: 700 }}>−{penaltyHp} HP</span>
        </div>
      </div>

      <button onClick={onRevive} style={{
        background: 'linear-gradient(90deg, #7f1d1d, #991b1b)',
        border: '1px solid #ef4444', borderRadius: 10,
        padding: '14px 48px', color: '#fca5a5',
        fontFamily: "'Orbitron', sans-serif", fontWeight: 700,
        fontSize: 13, cursor: 'pointer', letterSpacing: 4,
        boxShadow: '0 0 28px #ef444455',
      }}>
        WIEDERGEBURT
      </button>
      <div style={{ marginTop: 16, fontSize: 11, color: '#3a0000', letterSpacing: 2, textAlign: 'center' }}>
        Lass das nicht wieder passieren, Jäger.
      </div>
    </div>
  )
}
