import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  CheckCircle2,
  ExternalLink,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react'
import { GitHubIcon } from './BrandIcons'

const DIFFICULTIES = {
  Easy: { max: 50, attempts: 8 },
  Medium: { max: 100, attempts: 7 },
  Hard: { max: 250, attempts: 6 },
}

function GuessingGameDemo() {
  const [difficulty, setDifficulty] = useState('Medium')
  const [target, setTarget] = useState(() => Math.floor(Math.random() * 100) + 1)
  const [guess, setGuess] = useState('')
  const [history, setHistory] = useState([])
  const [status, setStatus] = useState('playing') // playing | won | lost
  const [feedback, setFeedback] = useState('Pick a number between 1 and 100 to start!')

  const cfg = DIFFICULTIES[difficulty]
  const attemptsLeft = cfg.attempts - history.length

  const resetGame = (nextDiff = difficulty) => {
    const nextCfg = DIFFICULTIES[nextDiff]
    setDifficulty(nextDiff)
    setTarget(Math.floor(Math.random() * nextCfg.max) + 1)
    setGuess('')
    setHistory([])
    setStatus('playing')
    setFeedback(`New ${nextDiff} round! Guess a number between 1 and ${nextCfg.max}.`)
  }

  const handleGuess = (e) => {
    e.preventDefault()
    if (status !== 'playing') return
    const num = Number.parseInt(guess, 10)
    if (Number.isNaN(num) || num < 1 || num > cfg.max) {
      setFeedback(`Enter a valid whole number from 1 to ${cfg.max}.`)
      return
    }
    const nextHistory = [...history, num]
    setHistory(nextHistory)
    setGuess('')

    if (num === target) {
      setStatus('won')
      setFeedback(`Spot on! You guessed ${target} in ${nextHistory.length} attempt(s).`)
      return
    }
    if (nextHistory.length >= cfg.attempts) {
      setStatus('lost')
      setFeedback(`Out of attempts! The secret number was ${target}.`)
      return
    }
    const diff = Math.abs(target - num)
    const hint = diff <= 5 ? ' (Very close!)' : diff <= 15 ? ' (Getting warm)' : ''
    setFeedback(num < target ? `Too low! Try higher.${hint}` : `Too high! Try lower.${hint}`)
  }

  return (
    <div className="rounded-xl border border-purple-400/20 bg-[#050817]/90 p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs text-purple-300 uppercase">Interactive Mini-Game</span>
        <div className="flex gap-1.5">
          {Object.keys(DIFFICULTIES).map((level) => (
            <button
              key={level}
              type="button"
              onClick={() => resetGame(level)}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                difficulty === level
                  ? 'bg-purple-600 text-white shadow-[0_0_14px_rgba(147,51,234,0.5)]'
                  : 'bg-white/5 text-slate-300 hover:bg-white/10'
              }`}
            >
              {level}
            </button>
          ))}
        </div>
      </div>

      <p className="mb-3 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-slate-200">
        {feedback}
      </p>

      <form onSubmit={handleGuess} className="flex gap-2">
        <input
          type="number"
          min={1}
          max={cfg.max}
          value={guess}
          onChange={(e) => setGuess(e.target.value)}
          disabled={status !== 'playing'}
          placeholder={`1 – ${cfg.max}`}
          className="w-full rounded-lg border border-white/15 bg-[#090e24] px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-purple-400 focus:outline-none"
        />
        <button
          type="submit"
          disabled={status !== 'playing'}
          className="rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110 disabled:opacity-50"
        >
          Guess
        </button>
        <button
          type="button"
          onClick={() => resetGame(difficulty)}
          aria-label="Reset game"
          className="rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-slate-300 transition hover:bg-white/10 hover:text-white"
        >
          <RotateCcw size={15} />
        </button>
      </form>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
        <span>Attempts left: {attemptsLeft}</span>
        <span>History: {history.length ? history.join(', ') : '—'}</span>
      </div>
    </div>
  )
}

function ExpenseTrackerDemo() {
  const [items, setItems] = useState([
    { id: 1, title: 'Freelance UI Task', amount: 3500, type: 'income' },
    { id: 2, title: 'Cloud Hosting & Domain', amount: 650, type: 'expense' },
    { id: 3, title: 'Tech Books & Coffee', amount: 420, type: 'expense' },
  ])
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [type, setType] = useState('expense')

  const income = items.filter((i) => i.type === 'income').reduce((acc, i) => acc + i.amount, 0)
  const expense = items.filter((i) => i.type === 'expense').reduce((acc, i) => acc + i.amount, 0)
  const balance = income - expense

  const addEntry = (e) => {
    e.preventDefault()
    const val = Number.parseFloat(amount)
    if (!title.trim() || Number.isNaN(val) || val <= 0) return
    setItems((prev) => [{ id: Date.now(), title: title.trim(), amount: val, type }, ...prev])
    setTitle('')
    setAmount('')
  }

  return (
    <div className="rounded-xl border border-purple-400/20 bg-[#050817]/90 p-4">
      <div className="mb-3 grid grid-cols-3 gap-2 text-center">
        <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2">
          <p className="text-[10px] text-slate-400 uppercase">Balance</p>
          <p className="font-mono text-sm font-semibold text-white">₹{balance.toLocaleString()}</p>
        </div>
        <div className="rounded-lg border border-emerald-400/20 bg-emerald-500/10 p-2">
          <p className="text-[10px] text-emerald-300 uppercase">Income</p>
          <p className="font-mono text-sm font-semibold text-emerald-300">+₹{income.toLocaleString()}</p>
        </div>
        <div className="rounded-lg border border-rose-400/20 bg-rose-500/10 p-2">
          <p className="text-[10px] text-rose-300 uppercase">Expense</p>
          <p className="font-mono text-sm font-semibold text-rose-300">-₹{expense.toLocaleString()}</p>
        </div>
      </div>

      <form onSubmit={addEntry} className="mb-3 grid grid-cols-1 gap-2 sm:grid-cols-12">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Item title"
          className="rounded-lg border border-white/15 bg-[#090e24] px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:border-purple-400 focus:outline-none sm:col-span-5"
        />
        <input
          type="number"
          min={1}
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="₹ Amount"
          className="rounded-lg border border-white/15 bg-[#090e24] px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:border-purple-400 focus:outline-none sm:col-span-3"
        />
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="rounded-lg border border-white/15 bg-[#090e24] px-2 py-1.5 text-xs text-slate-200 focus:border-purple-400 focus:outline-none sm:col-span-2"
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1 rounded-lg bg-purple-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-purple-500 sm:col-span-2"
        >
          <Plus size={13} /> Add
        </button>
      </form>

      <div className="max-h-32 space-y-1.5 overflow-y-auto pr-1">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.03] px-3 py-1.5 text-xs"
          >
            <span className="text-slate-200">{item.title}</span>
            <div className="flex items-center gap-2">
              <span
                className={
                  item.type === 'income' ? 'font-mono text-emerald-300' : 'font-mono text-rose-300'
                }
              >
                {item.type === 'income' ? '+' : '-'}₹{item.amount.toLocaleString()}
              </span>
              <button
                type="button"
                onClick={() => setItems((prev) => prev.filter((x) => x.id !== item.id))}
                aria-label={`Remove ${item.title}`}
                className="text-slate-500 transition hover:text-rose-400"
              >
                <Trash2 size={13} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

const SAMPLE_STUDENTS = [
  { roll: 'CS101', name: 'Aarav Sharma', sem: 'Sem 4', gpa: '8.9', attendance: '95%' },
  { roll: 'CS102', name: 'Diya Nair', sem: 'Sem 4', gpa: '9.2', attendance: '98%' },
  { roll: 'CS103', name: 'Karthik Rao', sem: 'Sem 4', gpa: '8.4', attendance: '91%' },
]

function StudentSystemDemo() {
  const [query, setQuery] = useState('')
  const filtered = SAMPLE_STUDENTS.filter(
    (s) =>
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.roll.toLowerCase().includes(query.toLowerCase()),
  )

  return (
    <div className="rounded-xl border border-purple-400/20 bg-[#050817]/90 p-4">
      <div className="mb-3 flex items-center gap-2 rounded-lg border border-white/15 bg-[#090e24] px-3 py-1.5">
        <Search size={14} className="text-slate-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search sample records by name or ID (e.g. CS102)..."
          className="w-full bg-transparent text-xs text-white placeholder-slate-500 focus:outline-none"
        />
      </div>
      <div className="space-y-1.5">
        {filtered.length ? (
          filtered.map((s) => (
            <div
              key={s.roll}
              className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/5 bg-white/[0.03] px-3 py-2 text-xs"
            >
              <div>
                <span className="mr-2 font-mono text-purple-300">{s.roll}</span>
                <span className="font-medium text-white">{s.name}</span>
              </div>
              <div className="flex items-center gap-3 font-mono text-[11px] text-slate-300">
                <span>{s.sem}</span>
                <span className="text-sky-300">GPA {s.gpa}</span>
                <span className="text-emerald-300">{s.attendance}</span>
              </div>
            </div>
          ))
        ) : (
          <p className="py-2 text-center text-xs text-slate-400">No matching student record found.</p>
        )}
      </div>
    </div>
  )
}

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="glass-surface relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-purple-400/30 p-6 shadow-[0_25px_70px_rgba(4,6,17,0.9)]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project preview"
              className="absolute top-4 right-4 z-20 rounded-xl border border-white/10 bg-black/50 p-2 text-slate-300 transition hover:border-purple-400/40 hover:text-white"
            >
              <X size={18} />
            </button>

            <div className="mb-5 overflow-hidden rounded-2xl border border-white/10">
              <img
                src={project.image}
                alt={project.imageAlt}
                className="aspect-video w-full object-cover"
              />
            </div>

            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-purple-400/30 bg-purple-500/15 px-3 py-0.5 font-mono text-xs text-purple-200">
                {project.category}
              </span>
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-xs text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h3 id="project-modal-title" className="font-display text-2xl font-bold text-white">
              {project.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">{project.description}</p>

            <div className="mt-4 space-y-2">
              <p className="font-mono text-xs tracking-wider text-slate-400 uppercase">
                Key Highlights
              </p>
              <ul className="space-y-1.5">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-200">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-purple-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Interactive Sandbox per project */}
            <div className="mt-5">
              {project.demoType === 'guessing' && <GuessingGameDemo />}
              {project.demoType === 'expense' && <ExpenseTrackerDemo />}
              {project.demoType === 'student' && <StudentSystemDemo />}
              {project.demoType === 'portfolio' && (
                <div className="flex items-center gap-3 rounded-xl border border-purple-400/20 bg-purple-500/10 p-4 text-xs text-purple-100">
                  <Sparkles size={18} className="shrink-0 text-purple-300" />
                  <span>
                    You are viewing the live production build of this portfolio right now—featuring
                    Framer Motion animations, Tailwind CSS glassmorphism, and interactive demos.
                  </span>
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-white/10"
              >
                Close
              </button>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(124,58,237,0.4)] transition hover:brightness-110"
              >
                <GitHubIcon size={16} />
                View on GitHub
                <ExternalLink size={14} />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
