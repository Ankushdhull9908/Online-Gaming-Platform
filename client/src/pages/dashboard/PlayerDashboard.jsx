import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const player = {
  username: 'ANKUSH',
  ingameId: 'Ankush_007',
  level: 12,
  xp: 7450,
  coins: 2500,
  profileurl: '',
  createdAt: 'Nov 2026'
}

const stats = {
  wins: 18,
  losses: 7,
  totalGames: 25,
  totalPoints: 4850,
  bestScore: 850,
  totalMoves: 1240,
  bestStreak: 5,
  currentStreak: 2,
  totalLadders: 32,
  totalSnakes: 18
}

const games = [
  {
    _id: '1',
    result: 'win',
    opponent: { ingameId: 'ProGamer' },
    snakesHit: 1,
    laddersClimbed: 4,
    totalMoves: 45,
    durationSec: 320,
    pointsEarned: 250,
    playedAt: '2 minutes ago',
    gameMode: 'Online'
  },
  {
    _id: '2',
    result: 'loss',
    opponent: { ingameId: 'ShadowX' },
    snakesHit: 3,
    laddersClimbed: 2,
    totalMoves: 52,
    durationSec: 410,
    pointsEarned: 50,
    playedAt: '1 hour ago',
    gameMode: 'Online'
  }
]

const leaderboard = [
  { player: { ingameId: 'ProGamer' }, totalPoints: 9850 },
  { player: { ingameId: 'ShadowX' }, totalPoints: 4200 },
  { player: { ingameId: 'NinjaBoy' }, totalPoints: 3900 }
]

const ACHIEVEMENTS = [
  { icon: '🏆', name: 'First Blood', desc: 'Win your first game', check: s => s.wins >= 1 },
  { icon: '🔥', name: 'On Fire', desc: 'Win 5 games', check: s => s.wins >= 5 },
  { icon: '⚔️', name: 'Veteran', desc: 'Win 20 games', check: s => s.wins >= 20 },
  { icon: '⚡', name: 'Hot Streak', desc: '3-game win streak', check: s => s.bestStreak >= 3 },
  { icon: '🌩️', name: 'Unstoppable', desc: '5-game win streak', check: s => s.bestStreak >= 5 },
  { icon: '🪜', name: 'Climber', desc: 'Climb 10 ladders total', check: s => s.totalLadders >= 10 },
  { icon: '💎', name: 'High Scorer', desc: 'Score 500+ in one game', check: s => s.bestScore >= 500 },
  { icon: '🎯', name: 'Centurion', desc: 'Play 100 games', check: s => s.totalGames >= 100 }
]

const RANK_TIERS = [
  {
    name: 'BRONZE',
    emoji: '🥉',
    minXp: 0,
    badgeClass:
      'border-amber-500/40 bg-gradient-to-r from-amber-700/20 via-amber-500/15 to-orange-600/20 text-amber-300 shadow-[0_0_18px_rgba(217,119,6,0.2)]'
  },
  {
    name: 'SILVER',
    emoji: '🥈',
    minXp: 1000,
    badgeClass:
      'border-slate-300/45 bg-gradient-to-r from-slate-400/20 via-white/10 to-slate-500/20 text-slate-100 shadow-[0_0_18px_rgba(203,213,225,0.2)]'
  },
  {
    name: 'GOLD',
    emoji: '👑',
    minXp: 2500,
    badgeClass:
      'border-amber-400/55 bg-gradient-to-r from-yellow-500/20 via-amber-400/20 to-orange-400/20 text-amber-200 shadow-[0_0_22px_rgba(251,191,36,0.28)]'
  },
  {
    name: 'PLATINUM',
    emoji: '💠',
    minXp: 5000,
    badgeClass:
      'border-teal-400/50 bg-gradient-to-r from-teal-500/20 via-cyan-400/15 to-emerald-400/20 text-teal-200 shadow-[0_0_22px_rgba(45,212,191,0.28)]'
  },
  {
    name: 'DIAMOND',
    emoji: '💎',
    minXp: 8000,
    badgeClass:
      'border-sky-400/60 bg-gradient-to-r from-sky-500/25 via-indigo-400/20 to-cyan-300/25 text-sky-100 shadow-[0_0_26px_rgba(56,189,248,0.34)]'
  },
  {
    name: 'ACE',
    emoji: '🔱',
    minXp: 12000,
    badgeClass:
      'border-rose-400/65 bg-gradient-to-r from-rose-500/25 via-fuchsia-500/20 to-amber-400/20 text-rose-100 shadow-[0_0_28px_rgba(244,63,94,0.38)]'
  }
]

function getRankTier(xp = 0) {
  let current = RANK_TIERS[0]
  for (const tier of RANK_TIERS) {
    if (xp >= tier.minXp) {
      current = tier
    }
  }
  return current
}

function WinRate({ stats }) {
  const rate = stats.totalGames
    ? Math.round((stats.wins / stats.totalGames) * 100)
    : 0

  return (
    <div className="mb-4 flex items-center gap-4 rounded-xl border border-white/10 bg-gradient-to-br from-[#121923] to-[#0d131b] p-4 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
      <div
        className="flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-full p-[3px] shadow-[0_0_24px_rgba(6,214,160,0.16)]"
        style={{
          background: `conic-gradient(#06d6a0 ${rate}%, rgba(255,255,255,0.08) ${rate}% 100%)`
        }}
      >
        <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-[#0d131b] text-center">
          <strong className="font-['JetBrains_Mono',monospace] text-sm font-bold text-[#06d6a0]">
            {rate}%
          </strong>
          <small className="text-[0.52rem] font-semibold tracking-[0.14em] text-[#8899aa]">
            WIN RATE
          </small>
        </div>
      </div>
      <div className="flex flex-col gap-1.5 text-xs text-[#94a3b8]">
        <div className="flex items-center justify-between gap-4">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#06d6a0] shadow-[0_0_8px_#06d6a0]" />
            Wins
          </span>
          <strong className="font-['JetBrains_Mono',monospace] text-[#f1f5f9]">
            {stats.wins}
          </strong>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#ff4d6d] shadow-[0_0_8px_#ff4d6d]" />
            Losses
          </span>
          <strong className="font-['JetBrains_Mono',monospace] text-[#f1f5f9]">
            {stats.losses}
          </strong>
        </div>
        <div className="flex items-center justify-between gap-4 border-t border-white/5 pt-1">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#64748b]" />
            Total
          </span>
          <strong className="font-['JetBrains_Mono',monospace] text-[#f1f5f9]">
            {stats.totalGames}
          </strong>
        </div>
      </div>
    </div>
  )
}

function StatBox({ value, label, color = '' }) {
  const colorClass =
    color === 'accent'
      ? 'text-[#00e5ff]'
      : color === 'gold'
      ? 'text-[#ffd166]'
      : color === 'green'
      ? 'text-[#06d6a0]'
      : color === 'red'
      ? 'text-[#ff4d6d]'
      : 'text-[#f1f5f9]'

  return (
    <div className="group rounded-xl border border-white/10 bg-[#111822]/90 px-3.5 py-3.5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] transition duration-200 hover:-translate-y-0.5 hover:border-[#00e5ff]/50 hover:bg-[#141d29]">
      <strong
        className={`block break-words font-['JetBrains_Mono',monospace] text-[1.2rem] font-bold tracking-tight ${colorClass}`}
      >
        {value}
      </strong>
      <small className="mt-1 block text-[0.62rem] font-medium uppercase tracking-[0.12em] text-[#64748b] transition-colors group-hover:text-[#94a3b8]">
        {label}
      </small>
    </div>
  )
}

function formatDuration(seconds = 0) {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins}m ${secs}s`
}

export default function PlayerDashboard() {
  const fileInputRef = useRef(null)

  const [image, setImage] = useState(null)

  const [uploading, setUploading] = useState(false)
  const [uploadError, setUploadError] = useState('')
  const navigate = useNavigate()

  const { user, logout } = useAuth()
  const [profileUrl, setProfileUrl] = useState(
    user?.profileurl || user?.playerprofile || ''
  )
  const [filter, setFilter] = useState('all')
  const [page, setPage] = useState(1)

  const xp = player.xp
  const xpInLevel = xp % 1000
  const xpPercent = (xpInLevel / 1000) * 100

  const currentXp = user?.xp ?? player.xp
  const tier = getRankTier(currentXp)


  const filteredGames = games.filter(
    game => filter === 'all' || game.result === filter
  )

  const pageSize = 4
  const pages = Math.max(1, Math.ceil(filteredGames.length / pageSize))
  const currentGames = filteredGames.slice(
    (page - 1) * pageSize,
    page * pageSize
  )

  const handleFilter = (value) => {
    setFilter(value)
    setPage(1)
  }

  async function handleProfileUpload() {
    if (!image) {
      setUploadError('Please select an image first')
      return
    }

    try {
      setUploading(true)
      setUploadError('')

      const formData = new FormData()
      formData.append('profile', image)

      console.log(formData)

      const response = await fetch(`${API}/api/image/upload`, {
        method: 'PUT',
        credentials: 'include',
        body: formData
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Profile upload failed')
      }

      setProfileUrl(data.imageUrl)

      setImage(null)
    } catch (error) {
      setUploadError(error.message)
    } finally {
      setUploading(false)
      fileInputRef.current.value = ''
    }
  }

  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-[#070b10] font-['DM_Sans',sans-serif] text-[#e8edf2] selection:bg-[#00e5ff]/20 selection:text-[#00e5ff] [&_*]:box-border">
      <div className="pointer-events-none fixed -top-[120px] -left-[120px] -z-10 h-[520px] w-[520px] rounded-full bg-[#00e5ff]/10 blur-[130px]" />
      <div className="pointer-events-none fixed -right-[80px] -bottom-[80px] -z-10 h-[440px] w-[440px] rounded-full bg-[#ff4d6d]/10 blur-[130px]" />
      <div className="pointer-events-none fixed top-[38%] left-[42%] -z-10 h-[340px] w-[340px] rounded-full bg-[#06d6a0]/10 blur-[130px]" />

      <nav className="sticky top-0 z-20 flex min-h-[62px] items-center justify-between border-b border-white/10 bg-[#070b10]/80 px-4 backdrop-blur-xl sm:px-8">
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          <span className="max-w-[135px] truncate rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-['JetBrains_Mono',monospace] text-xs text-[#94a3b8] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] sm:max-w-none">
            @{user?.username}
          </span>
          <button
            className="cursor-pointer rounded-lg border border-[#ff4d6d]/60 bg-[#ff4d6d]/10 px-3.5 py-1.5 text-[0.78rem] font-semibold tracking-[0.06em] text-[#ff758f] transition duration-200 hover:border-[#ff4d6d] hover:bg-[#ff4d6d] hover:text-white hover:shadow-[0_0_20px_rgba(255,77,109,0.35)]"
            onClick={logout}
          >
            LOGOUT
          </button>
        </div>
      </nav>

      <header className="relative z-10 flex flex-col items-start gap-5 overflow-hidden border-b border-white/10 bg-gradient-to-b from-white/[0.03] to-transparent px-4 pt-8 pb-7 max-[420px]:flex-col sm:flex-row sm:items-center sm:gap-8 sm:px-8 sm:pt-11 sm:pb-8">
        <div className="pointer-events-none fixed -top-[35px] -right-[20px] font-['Bebas_Neue',sans-serif] text-[14rem] leading-none tracking-[-5px] text-white/[0.025]">
          {user?.username}
        </div>

        <div className="relative shrink-0 cursor-pointer">
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={(e) => setImage(e.target.files[0])}
            hidden
          />

          <div
            className="flex h-[74px] w-[74px] items-center justify-center overflow-hidden bg-gradient-to-br from-[#00e5ff] via-[#38bdf8] to-[#06d6a0] p-[2px] text-[2rem] text-[#070b10] shadow-[0_12px_30px_rgba(0,229,255,0.2)] transition duration-300 hover:scale-[1.03] [clip-path:polygon(50%_0%,100%_25%,100%_75%,50%_100%,0%_75%,0%_25%)] sm:h-[96px] sm:w-[96px] sm:text-[2.6rem]"
            onClick={() => fileInputRef.current.click()}
            title="Select profile picture"
            style={{ cursor: 'pointer' }}
          >
            <div className="flex h-full w-full items-center justify-center overflow-hidden bg-[#0e151f] [clip-path:polygon(50%_0%,100%_25%,100%_75%,50%_100%,0%_75%,0%_25%)]">
              {user?.playerprofile ? (
                <img
                  src={user?.playerprofile}
                  alt="Player avatar"
                  className="h-full w-full object-cover"
                />
              ) : (
                <span>🎮</span>
              )}
            </div>
          </div>

          <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-[#00e5ff]/40 bg-gradient-to-r from-[#00e5ff] to-[#06d6a0] px-2.5 py-0.5 font-['JetBrains_Mono',monospace] text-[0.65rem] font-bold text-[#070b10] shadow-md">
            LVL {player.level}
          </span>

          <button
            className="absolute -top-1.5 -right-2.5 rounded-md border border-white/15 bg-[#121923]/95 px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[0.6rem] font-semibold text-[#00e5ff] shadow-md backdrop-blur transition hover:border-[#00e5ff] disabled:cursor-not-allowed disabled:opacity-50"
            onClick={handleProfileUpload}
            disabled={uploading || !image}
          >
            {uploading ? 'UPLOADING...' : 'EDIT'}
          </button>
        </div>

        {uploadError && (
          <p className="relative z-[2] mx-4 mt-4 rounded-xl border border-[#ff4d6d]/40 bg-[#ff4d6d]/10 px-4 py-3 text-[0.85rem] text-[#ffc2cc] backdrop-blur sm:mx-8">
            {uploadError}
          </p>
        )}

        <div className="min-w-0 flex-1">
          <h1 className="m-0 break-words bg-gradient-to-r from-white via-[#e8edf2] to-[#94a3b8] bg-clip-text font-['Bebas_Neue',sans-serif] text-[2.5rem] leading-none tracking-[0.08em] text-transparent sm:text-[3.6rem]">
            {user?.username}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-2 sm:gap-2.5">
            <span className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 text-[0.72rem] text-[#94a3b8] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] sm:text-[0.78rem]">
              🪙 <b className="font-['JetBrains_Mono',monospace] text-[#f8fafc]">{user?.coins.toLocaleString()}</b> coins
            </span>
            <span className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 text-[0.72rem] text-[#94a3b8] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] sm:text-[0.78rem]">
              ⚡ <b className="font-['JetBrains_Mono',monospace] text-[#f8fafc]">{user?.xp}</b> XP
            </span>
            <span className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 text-[0.72rem] text-[#94a3b8] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] sm:text-[0.78rem]">
              📅 Since <b className="text-[#f8fafc]">{player.createdAt}</b>
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-1 font-['JetBrains_Mono',monospace] text-[0.7rem] font-bold tracking-[0.1em] backdrop-blur-md transition duration-300 hover:scale-[1.03] sm:text-[0.76rem] ${tier.badgeClass}`}
            >
              <span className="text-sm leading-none drop-shadow">{tier.emoji}</span>
              <span>{tier.name}</span>
            </span>
          </div>

          <div className="mt-4 max-w-[600px]">
            <div className="mb-1.5 flex justify-between text-[0.72rem] font-medium text-[#94a3b8]">
              <span>XP Progress</span>
              <span className="font-['JetBrains_Mono',monospace] text-[#cbd5e1]">{0} / 1000</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full border border-white/5 bg-white/[0.06] p-[1px]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#00e5ff] via-[#38bdf8] to-[#06d6a0] shadow-[0_0_12px_rgba(0,229,255,0.45)] transition-[width] duration-[800ms] ease-out"
                style={{ width: `${50}%` }}
              />
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10 grid grid-cols-1 gap-[1px] bg-white/10 sm:grid-cols-[minmax(250px,0.8fr)_minmax(0,1.2fr)] lg:grid-cols-[290px_minmax(0,1fr)_270px]">
        <section className="min-w-0 bg-[#0b1017]/95 p-4 sm:p-6">
          <h2 className="mb-5 flex items-center gap-2 font-['Bebas_Neue',sans-serif] text-[1.15rem] tracking-[0.14em] text-[#cbd5e1]">
            <span className="text-[#00e5ff]">🐍</span> SNAKE &amp; LADDER
          </h2>

          <WinRate stats={stats} />

          <div className="mb-3 flex items-center gap-3 rounded-xl border border-white/10 bg-gradient-to-r from-[#121923] to-[#0f151e] p-3.5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)]">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#ffd166]/10 text-xl">
              🔥
            </span>
            <div className="flex-1">
              <strong className="block font-['JetBrains_Mono',monospace] text-[1.1rem] font-bold text-[#ffd166]">
                {stats.bestStreak}
              </strong>
              <small className="mt-0.5 block text-[0.6rem] font-semibold tracking-[0.12em] text-[#64748b]">
                BEST STREAK
              </small>
            </div>
            <div className="flex-1 text-right">
              <strong className="block font-['JetBrains_Mono',monospace] text-[1.1rem] font-bold text-[#00e5ff]">
                {stats.currentStreak}
              </strong>
              <small className="mt-0.5 block text-[0.6rem] font-semibold tracking-[0.12em] text-[#64748b]">
                CURRENT
              </small>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <StatBox value={stats.totalGames} label="Total Games" color="accent" />
            <StatBox value={stats.totalPoints} label="Total Points" color="gold" />
            <StatBox value={stats.bestScore} label="Best Score" color="gold" />
            <StatBox value={stats.totalMoves} label="Total Moves" />
            <StatBox value={`${stats.totalLadders} 🪜`} label="Ladders Hit" color="green" />
            <StatBox value={`${stats.totalSnakes} 🐍`} label="Snakes Hit" color="red" />
          </div>
        </section>

        <section className="min-w-0 bg-[#0b1017]/95 p-4 sm:col-start-2 sm:row-span-2 sm:p-6 lg:col-auto lg:row-auto">
          <h2 className="mb-5 flex items-center gap-2 font-['Bebas_Neue',sans-serif] text-[1.15rem] tracking-[0.14em] text-[#cbd5e1]">
            <span className="text-[#00e5ff]">📜</span> MATCH HISTORY
          </h2>

          <div className="mb-4 flex flex-wrap gap-2">
            {['all', 'win', 'loss', 'disconnected'].map(item => (
              <button
                key={item}
                className={`cursor-pointer rounded-lg border px-3 py-1.5 font-['JetBrains_Mono',monospace] text-[0.68rem] font-bold uppercase tracking-[0.08em] transition duration-150 ${
                  filter === item
                    ? 'border-[#00e5ff]/70 bg-[#00e5ff]/15 text-[#00e5ff] shadow-[0_0_16px_rgba(0,229,255,0.14)]'
                    : 'border-white/10 bg-white/[0.02] text-[#8899aa] hover:border-white/25 hover:bg-white/[0.05] hover:text-[#e8edf2]'
                }`}
                onClick={() => handleFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-2.5">
            {currentGames.length === 0 ? (
              <div className="rounded-xl border border-dashed border-white/10 bg-white/[0.015] px-4 py-12 text-center text-[#64748b]">
                <span className="mb-2 block text-[2.2rem]">🎲</span>
                <p className="m-0 text-[0.84rem]">
                  No {filter === 'all' ? '' : `${filter} `}games yet
                </p>
              </div>
            ) : (
              currentGames.map(game => (
                <article
                  className={`flex items-center gap-3 rounded-xl border border-white/10 border-l-[3.5px] bg-gradient-to-r from-[#121923] to-[#0e141d] px-3.5 py-3 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] transition duration-200 hover:translate-x-1 hover:border-white/20 sm:gap-4 sm:px-4 sm:py-3.5 ${
                    game.result === 'win'
                      ? 'border-l-[#06d6a0]'
                      : game.result === 'loss'
                      ? 'border-l-[#ff4d6d]'
                      : 'border-l-[#64748b]'
                  }`}
                  key={game._id}
                >
                  <span
                    className={`shrink-0 rounded-md border px-2.5 py-1 font-['JetBrains_Mono',monospace] text-[0.63rem] font-bold tracking-wider ${
                      game.result === 'win'
                        ? 'border-[#06d6a0]/40 bg-[#06d6a0]/15 text-[#06d6a0]'
                        : game.result === 'loss'
                        ? 'border-[#ff4d6d]/40 bg-[#ff4d6d]/15 text-[#ff4d6d]'
                        : 'border-white/15 bg-white/5 text-[#94a3b8]'
                    }`}
                  >
                    {game.result === 'win'
                      ? 'WIN'
                      : game.result === 'loss'
                      ? 'LOSS'
                      : 'DC'}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[0.86rem] font-semibold text-[#f1f5f9]">
                      vs {game.opponent?.ingameId || 'Unknown'}
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      <span className="rounded-md border border-white/10 bg-[#090d13]/80 px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[0.58rem] text-[#94a3b8] sm:text-[0.62rem]">
                        🐍 {game.snakesHit}
                      </span>
                      <span className="rounded-md border border-white/10 bg-[#090d13]/80 px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[0.58rem] text-[#94a3b8] sm:text-[0.62rem]">
                        🪜 {game.laddersClimbed}
                      </span>
                      <span className="rounded-md border border-white/10 bg-[#090d13]/80 px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[0.58rem] text-[#94a3b8] sm:text-[0.62rem]">
                        🎲 {game.totalMoves} moves
                      </span>
                      <span className="rounded-md border border-white/10 bg-[#090d13]/80 px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[0.58rem] text-[#94a3b8] sm:text-[0.62rem]">
                        ⏱ {formatDuration(game.durationSec)}
                      </span>
                      <span className="rounded-md border border-white/10 bg-[#090d13]/80 px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[0.58rem] text-[#94a3b8] sm:text-[0.62rem]">
                        {game.gameMode}
                      </span>
                    </div>
                  </div>

                  <div className="shrink-0 text-right">
                    <strong
                      className={`block font-['JetBrains_Mono',monospace] text-[0.95rem] font-bold ${
                        !game.pointsEarned ? 'text-[#64748b]' : 'text-[#ffd166]'
                      }`}
                    >
                      {game.pointsEarned > 0 ? '+' : ''}
                      {game.pointsEarned}
                    </strong>
                    <small className="mt-0.5 block text-[0.65rem] text-[#64748b]">
                      {game.playedAt}
                    </small>
                  </div>
                </article>
              ))
            )}
          </div>

          {pages > 1 && (
            <div className="mt-4 flex justify-center gap-1.5">
              {Array.from({ length: pages }, (_, i) => i + 1).map(number => (
                <button
                  key={number}
                  className={`h-8 w-8 cursor-pointer rounded-lg border font-['JetBrains_Mono',monospace] text-[0.72rem] font-semibold transition ${
                    page === number
                      ? 'border-[#00e5ff] bg-[#00e5ff]/15 text-[#00e5ff]'
                      : 'border-white/10 bg-[#111822] text-[#8899aa] hover:border-white/25 hover:text-[#e8edf2]'
                  }`}
                  onClick={() => setPage(number)}
                >
                  {number}
                </button>
              ))}
            </div>
          )}
        </section>

        <section className="flex min-w-0 flex-col gap-6 bg-[#0b1017]/95 p-4 sm:col-start-1 sm:p-6 lg:col-auto">
          <div>
            <h2 className="mb-5 flex items-center gap-2 font-['Bebas_Neue',sans-serif] text-[1.15rem] tracking-[0.14em] text-[#cbd5e1]">
              <span className="text-[#00e5ff]">🏆</span> LEADERBOARD
            </h2>

            <div className="flex flex-col gap-2">
              {leaderboard.map((row, index) => {
                const isMe = row.player.ingameId === player.ingameId

                return (
                  <div
                    className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 transition ${
                      isMe
                        ? 'border-[#00e5ff]/50 bg-[#00e5ff]/10 shadow-[0_0_20px_rgba(0,229,255,0.08)]'
                        : 'border-white/10 bg-[#111822]/90 hover:border-white/20'
                    }`}
                    key={row.player.ingameId}
                  >
                    <span className="w-6 shrink-0 text-center font-['JetBrains_Mono',monospace] text-[0.76rem] font-bold text-[#94a3b8]">
                      {['🥇', '🥈', '🥉'][index] || `#${index + 1}`}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-[0.8rem] font-medium text-[#e8edf2]">
                      {row.player.ingameId}
                      {isMe ? (
                        <span className="ml-1 font-['JetBrains_Mono',monospace] text-[0.65rem] text-[#00e5ff]">
                          ← you
                        </span>
                      ) : null}
                    </span>
                    <strong className="font-['JetBrains_Mono',monospace] text-[0.75rem] font-bold text-[#ffd166]">
                      {row.totalPoints.toLocaleString()}
                    </strong>
                  </div>
                )
              })}
            </div>
          </div>

          <div>
            <h2 className="mb-5 flex items-center gap-2 font-['Bebas_Neue',sans-serif] text-[1.15rem] tracking-[0.14em] text-[#cbd5e1]">
              <span className="text-[#00e5ff]">🏅</span> ACHIEVEMENTS
            </h2>

            <div className="grid grid-cols-2 gap-2">
              {ACHIEVEMENTS.map(achievement => {
                const unlocked = achievement.check(stats)

                return (
                  <div
                    className={`min-w-0 rounded-xl border p-3 transition duration-200 ${
                      unlocked
                        ? 'border-[#ffd166]/45 bg-gradient-to-br from-[#ffd166]/12 to-[#121923] shadow-[inset_0_1px_0_0_rgba(255,209,102,0.12)] hover:-translate-y-0.5'
                        : 'border-white/[0.07] bg-[#101620]/70 opacity-45 grayscale'
                    }`}
                    key={achievement.name}
                  >
                    <span className="mb-1.5 block text-[1.35rem]">{achievement.icon}</span>
                    <strong className="block text-[0.7rem] font-semibold text-[#f1f5f9]">
                      {achievement.name}
                    </strong>
                    <small className="mt-1 block text-[0.6rem] leading-[1.35] text-[#64748b]">
                      {achievement.desc}
                    </small>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}