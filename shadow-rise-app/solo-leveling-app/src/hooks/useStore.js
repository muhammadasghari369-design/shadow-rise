import { useState, useEffect, useCallback, useRef } from 'react'
import { STORAGE_KEY, TODAY, DEFAULT_QUESTS, MAX_HP, getRankIdx, RANKS } from '../utils/gameData.js'

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch { return null }
}
function saveState(s) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(s)) } catch {}
}

export function useStore() {
  const initState = () => {
    const saved = loadState()
    if (saved) {
      // New day check — apply penalties
      if (saved.lastDay && saved.lastDay !== TODAY()) {
        const quests = saved.quests || DEFAULT_QUESTS
        const missed = quests.filter(q => (saved.progress?.[q.id] || 0) < q.target)
        const penaltyXp = missed.reduce((a, q) => a + q.penalty, 0)
        const penaltyHp = missed.length * 20
        const newHp = Math.max(0, (saved.hp ?? MAX_HP) - penaltyHp)
        const newXp = Math.max(0, (saved.xp ?? 0) - penaltyXp)
        return {
          ...saved,
          xp: newXp,
          hp: newHp,
          progress: {},
          lastDay: TODAY(),
          showDeath: missed.length > 0,
          deathMissed: missed.length,
          deathPenaltyXp: penaltyXp,
          deathPenaltyHp: penaltyHp,
          // streak logic
          streak: missed.length === 0 ? (saved.streak || 0) + 1 : 0,
          history: [
            ...(saved.history || []),
            { date: saved.lastDay, completed: quests.length - missed.length, total: quests.length }
          ].slice(-30), // keep last 30 days
        }
      }
      return { showDeath: false, deathMissed: 0, deathPenaltyXp: 0, deathPenaltyHp: 0, ...saved }
    }
    return {
      quests: DEFAULT_QUESTS,
      xp: 0,
      hp: MAX_HP,
      progress: {},
      lastDay: TODAY(),
      showDeath: false,
      deathMissed: 0,
      deathPenaltyXp: 0,
      deathPenaltyHp: 0,
      skills: {},
      streak: 0,
      history: [],
      name: 'Jäger',
    }
  }

  const [state, setState] = useState(initState)
  const prevRankRef = useRef(getRankIdx(state.xp || 0))
  const [rankUpRank, setRankUpRank] = useState(null)

  useEffect(() => { saveState(state) }, [state])

  // Rank up detection
  const rankIdx = getRankIdx(state.xp || 0)
  useEffect(() => {
    if (prevRankRef.current < rankIdx) {
      setRankUpRank(RANKS[rankIdx])
      setTimeout(() => setRankUpRank(null), 3500)
    }
    prevRankRef.current = rankIdx
  }, [rankIdx])

  const updateProgress = useCallback((questId, val) => {
    setState(prev => {
      const quest = prev.quests.find(q => q.id === questId)
      if (!quest) return prev
      const oldProg = prev.progress?.[questId] || 0
      const newProg = typeof val === 'function' ? val(oldProg) : val
      const wasDone = oldProg >= quest.target
      const nowDone = newProg >= quest.target
      let xpDelta = 0
      if (!wasDone && nowDone) xpDelta = quest.xp
      if (wasDone && !nowDone) xpDelta = -quest.xp
      return {
        ...prev,
        xp: Math.max(0, (prev.xp || 0) + xpDelta),
        progress: { ...prev.progress, [questId]: newProg }
      }
    })
  }, [])

  const addQuest = useCallback(q => {
    setState(prev => ({ ...prev, quests: [...(prev.quests || []), { ...q, id: Date.now() }] }))
  }, [])

  const deleteQuest = useCallback(id => {
    setState(prev => ({
      ...prev,
      quests: prev.quests.filter(q => q.id !== id),
      progress: Object.fromEntries(Object.entries(prev.progress || {}).filter(([k]) => Number(k) !== id))
    }))
  }, [])

  const unlockSkill = useCallback(skill => {
    setState(prev => ({
      ...prev,
      skills: { ...(prev.skills || {}), [skill.id]: true },
      xp: (prev.xp || 0) + skill.xpReward
    }))
  }, [])

  const revive = useCallback(() => {
    setState(prev => ({ ...prev, showDeath: false }))
  }, [])

  const setName = useCallback(name => {
    setState(prev => ({ ...prev, name }))
  }, [])

  const healHp = useCallback(amount => {
    setState(prev => ({ ...prev, hp: Math.min(MAX_HP, (prev.hp || 0) + amount) }))
  }, [])

  return {
    state,
    rankUpRank,
    updateProgress,
    addQuest,
    deleteQuest,
    unlockSkill,
    revive,
    setName,
    healHp,
  }
}
