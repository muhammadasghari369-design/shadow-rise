// ── RANKS ──────────────────────────────────────────────────────
export const RANKS = [
  { name: "E",   color: "#9ca3af", glow: "#9ca3af44", glowWide: "#9ca3af22", xpNeeded: 0,     title: "Gewöhnlicher Mensch",    desc: "Du bist noch kein Jäger. Der Weg beginnt jetzt." },
  { name: "D",   color: "#4ade80", glow: "#4ade8044", glowWide: "#4ade8022", xpNeeded: 600,   title: "Anfänger Jäger",         desc: "Du hast die erste Schwelle überschritten." },
  { name: "C",   color: "#60a5fa", glow: "#60a5fa44", glowWide: "#60a5fa22", xpNeeded: 1500,  title: "Bronzener Krieger",      desc: "Disziplin formt deinen Körper." },
  { name: "B",   color: "#a78bfa", glow: "#a78bfa44", glowWide: "#a78bfa22", xpNeeded: 3000,  title: "Silberner Ritter",       desc: "Du übertriffst die meisten Menschen." },
  { name: "A",   color: "#f59e0b", glow: "#f59e0b44", glowWide: "#f59e0b22", xpNeeded: 5500,  title: "Goldener Kämpfer",       desc: "Furcht kennt dich nicht mehr." },
  { name: "S",   color: "#f97316", glow: "#f9731644", glowWide: "#f9731622", xpNeeded: 9000,  title: "Nationaler Rang Jäger",  desc: "Eine Legende wird geboren." },
  { name: "SS",  color: "#ef4444", glow: "#ef444444", glowWide: "#ef444422", xpNeeded: 14000, title: "Legendärer Jäger",       desc: "Dein Name wird in Geschichte eingraviert." },
  { name: "SSS", color: "#4fc3f7", glow: "#4fc3f744", glowWide: "#4fc3f722", xpNeeded: 22000, title: "Der Schatten-Monarch",   desc: "Du hast die Grenzen des Menschlichen überwunden." },
]

export const MAX_HP = 100
export const STORAGE_KEY = "shadow_rise_v1"
export const TODAY = () => new Date().toDateString()

export function getRankIdx(xp) {
  let idx = 0
  for (let i = 0; i < RANKS.length; i++) { if (xp >= RANKS[i].xpNeeded) idx = i }
  return Math.min(idx, RANKS.length - 1)
}
export function getXpForNextRank(xp) {
  const idx = getRankIdx(xp)
  return idx >= RANKS.length - 1 ? null : RANKS[idx + 1].xpNeeded
}
export function getXpInCurrentRank(xp) {
  const idx = getRankIdx(xp)
  return xp - RANKS[idx].xpNeeded
}
export function getXpRangeForRank(idx) {
  const start = RANKS[idx].xpNeeded
  const end = idx < RANKS.length - 1 ? RANKS[idx + 1].xpNeeded : null
  return { start, end, range: end ? end - start : null }
}
export function fmtTime(sec) {
  const h = Math.floor(sec / 3600)
  const m = Math.floor((sec % 3600) / 60).toString().padStart(2, "0")
  const s = (sec % 60).toString().padStart(2, "0")
  return h > 0 ? `${h}:${m}:${s}` : `${m}:${s}`
}

// ── SKILLS ─────────────────────────────────────────────────────
export const ALL_SKILLS = [
  // Calisthenics
  { id:"s1",  name:"Muscle Up",          icon:"🔝", desc:"Kombinierter Klimmzug + Dip über die Stange in einer fließenden Bewegung", category:"Calisthenics", rankReq:2, xpReward:200 },
  { id:"s2",  name:"Dragon Flag",        icon:"🐉", desc:"Körper kerzengrade wie ein Brett, nur Schulterblätter auf der Bank", category:"Calisthenics", rankReq:3, xpReward:300 },
  { id:"s3",  name:"Human Flag",         icon:"🚩", desc:"Körper horizontal an einer Vertikalstange halten — pure Lateralkraft", category:"Calisthenics", rankReq:4, xpReward:400 },
  { id:"s4",  name:"Front Lever",        icon:"⚖️", desc:"Körper horizontal, Arme gestreckt, hängend an der Stange", category:"Calisthenics", rankReq:3, xpReward:350 },
  { id:"s5",  name:"Back Lever",         icon:"🔄", desc:"Rücklings horizontal an der Stange — Schultern und Kern unter Hochspannung", category:"Calisthenics", rankReq:3, xpReward:320 },
  { id:"s6",  name:"Planche",            icon:"✈️", desc:"Körper parallel zum Boden, nur auf den Händen balanciert", category:"Calisthenics", rankReq:5, xpReward:500 },
  { id:"s7",  name:"Handstand Push-Up",  icon:"🤸", desc:"Liegestütz im freistehenden Handstand — Elite-Schulterkraft", category:"Calisthenics", rankReq:3, xpReward:280 },
  { id:"s8",  name:"Pistol Squat",       icon:"🦵", desc:"Einbeinige tiefe Kniebeuge ohne Abstützung, anderes Bein gestreckt", category:"Calisthenics", rankReq:2, xpReward:150 },
  { id:"s9",  name:"One Arm Push-Up",    icon:"☝️", desc:"Liegestütz mit nur einem Arm, Körper gerade wie ein Brett", category:"Calisthenics", rankReq:3, xpReward:280 },
  { id:"s10", name:"Archer Push-Up",     icon:"🏹", desc:"Liegestütz mit einem gestreckten Arm seitlich — asymmetrische Kraft", category:"Calisthenics", rankReq:1, xpReward:120 },
  { id:"s11", name:"L-Sit",             icon:"💺", desc:"Beine parallel zum Boden heben, nur auf Händen — Core-Meisterschaft", category:"Calisthenics", rankReq:2, xpReward:160 },
  // Kraft
  { id:"s12", name:"100 Liegestütze",    icon:"💪", desc:"100 Liegestütze ohne Pause in einer einzigen Session", category:"Kraft", rankReq:1, xpReward:100 },
  { id:"s13", name:"50 Klimmzüge",       icon:"🏋️", desc:"50 Klimmzüge in einer einzigen Trainingseinheit", category:"Kraft", rankReq:2, xpReward:200 },
  { id:"s14", name:"5 Min Plank",        icon:"🔥", desc:"5 Minuten Plank am Stück — eiserner Kern", category:"Kraft", rankReq:2, xpReward:160 },
  { id:"s15", name:"200 Dips",           icon:"⬇️", desc:"200 Dips an einem Tag, aufgeteilt in beliebige Sets", category:"Kraft", rankReq:2, xpReward:180 },
  { id:"s16", name:"1000 Sit-Ups",       icon:"🌀", desc:"1000 Sit-Ups verteilt über einen einzigen Tag", category:"Kraft", rankReq:3, xpReward:250 },
  // Ausdauer
  { id:"s17", name:"5km unter 25 Min",   icon:"⚡", desc:"5 Kilometer in unter 25 Minuten laufen", category:"Ausdauer", rankReq:1, xpReward:120 },
  { id:"s18", name:"10km Lauf",          icon:"🏃", desc:"10 Kilometer ohne Pause laufen", category:"Ausdauer", rankReq:2, xpReward:180 },
  { id:"s19", name:"Halbmarathon",       icon:"🥈", desc:"21,1 Kilometer am Stück absolvieren", category:"Ausdauer", rankReq:4, xpReward:400 },
  { id:"s20", name:"Marathon",           icon:"🏅", desc:"Den vollen Marathon (42,2km) bezwingen", category:"Ausdauer", rankReq:5, xpReward:600 },
  { id:"s21", name:"1h Seilspringen",    icon:"🪢", desc:"60 Minuten ununterbrochenes Seilspringen", category:"Ausdauer", rankReq:2, xpReward:160 },
]

// ── DEFAULT QUESTS ──────────────────────────────────────────────
export const DEFAULT_QUESTS = [
  { id:1, title:"Liegestütze",  type:"counter", target:50,   xp:60,  icon:"💪", penalty:40 },
  { id:2, title:"Klimmzüge",   type:"counter", target:20,   xp:80,  icon:"🏋️", penalty:50 },
  { id:3, title:"Kniebeugen",  type:"counter", target:60,   xp:55,  icon:"🦵", penalty:35 },
  { id:4, title:"Sit-Ups",     type:"counter", target:50,   xp:50,  icon:"🌀", penalty:30 },
  { id:5, title:"Laufen",      type:"timer",   target:1800, xp:90,  icon:"🏃", penalty:60 },
  { id:6, title:"Plank",       type:"timer",   target:120,  xp:45,  icon:"🔥", penalty:25 },
]
