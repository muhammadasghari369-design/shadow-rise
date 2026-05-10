import { useState } from 'react'
import { useStore } from './hooks/useStore.js'
import { getRankIdx, RANKS } from './utils/gameData.js'
import { XPBar, HPBar, Scanlines, BottomLine, SectionLabel } from './components/UI.jsx'
import { CounterQuest, TimerQuest } from './components/QuestCards.jsx'
import { DeathScreen } from './components/DeathScreen.jsx'
import { RankScreen } from './components/RankScreen.jsx'
import { SkillsScreen } from './components/SkillsScreen.jsx'
import { AddQuestModal } from './components/AddQuestModal.jsx'

// ── BOTTOM NAV ────────────────────────────────────────────────
function BottomNav({ active, onNav }) {
  const tabs = [
    { id: 'quests', icon: '⚔️', label: 'QUESTS' },
    { id: 'skills', icon: '⚡', label: 'SKILLS' },
    { id: 'rank',   icon: '🏅', label: 'RANG' },
  ]
  return (
    <div style={{
      position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 30,
      background: 'linear-gradient(180deg, transparent 0%, #04090f 30%)',
      backdropFilter: 'blur(16px)',
    }}>
      <div style={{ maxWidth: 440, margin: '0 auto', display: 'flex', borderTop: '1px solid #0d1e38', padding: '4px 0 8px' }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => onNav(t.id)} style={{
            flex: 1, background: 'transparent', border: 'none', cursor: 'pointer',
            padding: '10px 0 6px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
            transition: 'all 0.2s',
          }}>
            <span style={{ fontSize: active === t.id ? 22 : 20, transition: 'all 0.2s', filter: active === t.id ? 'drop-shadow(0 0 6px #4fc3f7)' : 'none' }}>{t.icon}</span>
            <span style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 9, fontWeight: 700, letterSpacing: 2, color: active === t.id ? '#4fc3f7' : '#1e4d8c', transition: 'all 0.2s' }}>{t.label}</span>
            {active === t.id && <div style={{ width: 20, height: 2, background: '#4fc3f7', borderRadius: 1, boxShadow: '0 0 6px #4fc3f7' }} />}
          </button>
        ))}
      </div>
    </div>
  )
}

// ── RANK UP NOTIFICATION ──────────────────────────────────────
function RankUpNotif({ rank }) {
  if (!rank) return null
  return (
    <div style={{
      position: 'fixed', top: '28%', left: '50%', zIndex: 260,
      animation: 'rankUpAnim 3.5s ease forwards',
      textAlign: 'center', pointerEvents: 'none',
    }}>
      <div style={{
        background: `linear-gradient(135deg, ${rank.color}11, #0d2a5a)`,
        border: `2px solid ${rank.color}`,
        borderRadius: 18, padding: '22px 48px',
        boxShadow: `0 0 100px ${rank.color}66, 0 0 200px ${rank.color}22`,
      }}>
        <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 11, color: rank.color, letterSpacing: 4, marginBottom: 8 }}>SYSTEM MELDUNG</div>
        <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 26, color: rank.color, fontWeight: 900, letterSpacing: 4, textShadow: `0 0 30px ${rank.color}` }}>
          RANG AUFSTIEG
        </div>
        <div style={{ fontSize: 32, margin: '8px 0', fontFamily: "'Orbitron', sans-serif", fontWeight: 900, color: rank.color }}>
          {rank.name}
        </div>
        <div style={{ fontSize: 13, color: '#c9d6e8', letterSpacing: 2 }}>{rank.title}</div>
      </div>
    </div>
  )
}

// ── QUEST SCREEN ─────────────────────────────────────────────
function QuestScreen({ state, updateProgress, deleteQuest, onAddQuest }) {
  const rankIdx = getRankIdx(state.xp || 0)
  const rank = RANKS[rankIdx]
  const completedCount = (state.quests || []).filter(q => (state.progress?.[q.id] || 0) >= q.target).length
  const totalXpToday = (state.quests || []).filter(q => (state.progress?.[q.id] || 0) >= q.target).reduce((a, q) => a + q.xp, 0)
  const allDone = completedCount === (state.quests || []).length

  return (
    <div style={{ paddingBottom: 90 }}>
      {/* Header */}
      <div style={{
        padding: '20px 18px 14px',
        borderBottom: '1px solid #0d1e38',
        background: 'linear-gradient(180deg, #071528 0%, transparent 100%)',
        position: 'sticky', top: 0, zIndex: 20, backdropFilter: 'blur(14px)',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <div>
            <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 9, color: '#1e4d8c', letterSpacing: 4, marginBottom: 2 }}>SHADOW RISE · SYSTEM</div>
            <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 17, fontWeight: 900, color: '#e8f4fd', letterSpacing: 2 }}>DAILY QUESTS</div>
          </div>
          <div style={{
            width: 50, height: 50, borderRadius: '50%',
            background: `linear-gradient(135deg, ${rank.color}22, #0d2a5a)`,
            border: `2px solid ${rank.color}`,
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            boxShadow: `0 0 18px ${rank.color}55`,
          }}>
            <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 15, color: rank.color, fontWeight: 900, lineHeight: 1 }}>{rank.name}</div>
          </div>
        </div>

        <XPBar xp={state.xp || 0} />
        <div style={{ marginTop: 5 }}><HPBar hp={state.hp ?? 100} /></div>

        {/* Stats */}
        <div style={{ display: 'flex', gap: 7, marginTop: 10 }}>
          {[
            { label: 'QUESTS', val: `${completedCount}/${(state.quests || []).length}`, color: allDone ? '#4fc3f7' : '#c9d6e8' },
            { label: 'HEUTE XP', val: `+${totalXpToday}`, color: '#22c55e' },
            { label: 'STREAK', val: `${state.streak || 0}🔥`, color: (state.streak || 0) >= 7 ? '#f59e0b' : '#c9d6e8' },
          ].map(s => (
            <div key={s.label} style={{ flex: 1, background: '#0a1525', border: '1px solid #1a2a45', borderRadius: 8, padding: '7px 8px', textAlign: 'center' }}>
              <div style={{ fontSize: 9, color: '#3a6fa8', letterSpacing: 1 }}>{s.label}</div>
              <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 13, fontWeight: 900, color: s.color, marginTop: 2 }}>{s.val}</div>
            </div>
          ))}
        </div>

        {/* Warning */}
        {!allDone && (
          <div style={{ marginTop: 8, background: '#1a000033', border: '1px solid #7f1d1d44', borderRadius: 8, padding: '6px 12px', fontSize: 10, color: '#fca5a5', letterSpacing: 1, textAlign: 'center' }}>
            ⚠ {(state.quests || []).length - completedCount} Quest{(state.quests || []).length - completedCount !== 1 ? 's' : ''} offen — Strafe bei Tagesende!
          </div>
        )}
        {allDone && (
          <div style={{ marginTop: 8, background: '#0a2a1a', border: '1px solid #22c55e44', borderRadius: 8, padding: '6px 12px', fontSize: 10, color: '#22c55e', letterSpacing: 2, textAlign: 'center', fontFamily: "'Orbitron', sans-serif" }}>
            ✦ ALLE QUESTS ABGESCHLOSSEN ✦
          </div>
        )}
      </div>

      {/* Quest list */}
      <div style={{ padding: '14px 14px 0' }}>
        <SectionLabel>AKTIVE MISSIONEN</SectionLabel>

        {(state.quests || []).map(q => {
          const prog = state.progress?.[q.id] || 0
          const isDone = prog >= q.target
          return (
            <div key={q.id} style={{ position: 'relative' }}>
              {q.type === 'counter'
                ? <CounterQuest quest={q} progress={prog} done={isDone} onUpdate={val => updateProgress(q.id, val)} />
                : <TimerQuest quest={q} progress={prog} done={isDone} onUpdate={val => updateProgress(q.id, val)} />
              }
              <button
                onClick={() => deleteQuest(q.id)}
                style={{ position: 'absolute', top: 10, right: 10, background: 'transparent', border: 'none', color: '#1e3a6e', fontSize: 13, cursor: 'pointer', padding: 2, lineHeight: 1, zIndex: 5 }}
                title="Quest löschen"
              >✕</button>
            </div>
          )
        })}

        {/* Add button */}
        <button onClick={onAddQuest} style={{
          width: '100%', marginTop: 4,
          background: 'linear-gradient(90deg, #0d1e38, #0f2545)',
          border: '1px dashed #1e4d8c', borderRadius: 10, padding: '13px',
          color: '#4fc3f7', fontFamily: "'Orbitron', sans-serif",
          fontWeight: 700, fontSize: 12, cursor: 'pointer', letterSpacing: 2,
        }}>+ NEUE QUEST HINZUFÜGEN</button>

        {/* Penalty list */}
        <div style={{ marginTop: 14, background: '#07101f', border: '1px solid #1a2a45', borderRadius: 10, padding: '12px 14px' }}>
          <div style={{ fontSize: 10, color: '#3a6fa8', letterSpacing: 2, marginBottom: 8 }}>STRAFEN BEI NICHTERFÜLLUNG</div>
          {(state.quests || []).map(q => {
            const isDone = (state.progress?.[q.id] || 0) >= q.target
            return (
              <div key={q.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: isDone ? '#1e4d8c' : '#fca5a5', marginBottom: 3, textDecoration: isDone ? 'line-through' : 'none' }}>
                <span>{q.icon} {q.title}</span>
                <span>-{q.penalty} XP</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

// ── APP ROOT ─────────────────────────────────────────────────
export default function App() {
  const { state, rankUpRank, updateProgress, addQuest, deleteQuest, unlockSkill, revive } = useStore()
  const [screen, setScreen] = useState('quests')
  const [showAddModal, setShowAddModal] = useState(false)

  return (
    <>
      <Scanlines />
      <RankUpNotif rank={rankUpRank} />
      {state.showDeath && (
        <DeathScreen
          missed={state.deathMissed}
          penaltyXp={state.deathPenaltyXp}
          penaltyHp={state.deathPenaltyHp}
          onRevive={revive}
        />
      )}
      {showAddModal && <AddQuestModal onAdd={q => { addQuest(q); setShowAddModal(false) }} onClose={() => setShowAddModal(false)} />}

      <div style={{
        minHeight: '100vh', minHeight: '100dvh',
        background: 'radial-gradient(ellipse at 50% 0%, #071528 0%, #04090f 65%)',
        maxWidth: 440, margin: '0 auto', position: 'relative',
      }}>
        {screen === 'quests' && (
          <QuestScreen state={state} updateProgress={updateProgress} deleteQuest={deleteQuest} onAddQuest={() => setShowAddModal(true)} />
        )}
        {screen === 'rank' && (
          <RankScreen xp={state.xp || 0} hp={state.hp ?? 100} streak={state.streak || 0} history={state.history || []} name={state.name || 'Jäger'} onClose={() => setScreen('quests')} />
        )}
        {screen === 'skills' && (
          <SkillsScreen xp={state.xp || 0} skills={state.skills || {}} onUnlock={unlockSkill} onClose={() => setScreen('quests')} />
        )}

        <BottomNav active={screen} onNav={setScreen} />
        <BottomLine color={RANKS[getRankIdx(state.xp || 0)].color} />
      </div>
    </>
  )
}
