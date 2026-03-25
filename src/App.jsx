import { useState, useEffect, useRef, useCallback } from 'react'
import Header from './components/Header'

const FALLBACK = {
  easy: [{ id: 'e1', text: 'The sun rose over the quiet town. Birds sang in the trees as people woke up and started their day. It was going to be a warm and sunny morning.' }],
  medium: [{ id: 'm1', text: 'Learning a new skill takes patience and consistent practice. Whether you are studying a language or mastering a sport, the key is to show up every day.' }],
  hard: [{ id: 'h1', text: 'Quantum entanglement continues to perplex physicists and philosophers alike. When two particles become entangled, measuring one instantaneously affects the other, regardless of the distance.' }]
}

export default function App() {
  const [passages, setPassages] = useState({})
  const [difficulty, setDifficulty] = useState('easy')
  const [mode, setMode] = useState('timed')
  const [passage, setPassage] = useState('')
  const [typedText, setTypedText] = useState('')
  const [phase, setPhase] = useState('idle') // idle | running | results
  const [wpm, setWpm] = useState(0)
  const [accuracy, setAccuracy] = useState(100)
  const [timeDisplay, setTimeDisplay] = useState(60)
  const [correctChars, setCorrectChars] = useState(0)
  const [incorrectChars, setIncorrectChars] = useState(0)
  const [resultType, setResultType] = useState('') // baseline | newbest | normal
  const [finalWpm, setFinalWpm] = useState(0)
  const [finalAccuracy, setFinalAccuracy] = useState(0)
  const [finalCorrect, setFinalCorrect] = useState(0)
  const [finalIncorrect, setFinalIncorrect] = useState(0)
  const [personalBest, setPersonalBest] = useState(() => {
    const pb = localStorage.getItem('typingPersonalBest')
    return pb ? parseInt(pb) : null
  })

  const timerRef = useRef(null)
  const timeElapsedRef = useRef(0)
  const passageRef = useRef(passage)
  const typedRef = useRef('')
  const displayRef = useRef(null)

  useEffect(() => { passageRef.current = passage }, [passage])

  // Load data
  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}data.json`)
      .then(r => r.json())
      .then(d => setPassages(d))
      .catch(() => setPassages(FALLBACK))
  }, [])

  useEffect(() => {
    if (Object.keys(passages).length > 0) pickPassage(difficulty, passages)
  }, [passages])

  const pickPassage = (diff, data) => {
    const list = data[diff] || FALLBACK[diff]
    const p = list[Math.floor(Math.random() * list.length)]
    setPassage(p.text)
    passageRef.current = p.text
  }

  const resetAll = useCallback((newMode = mode, newDiff = difficulty, data = passages) => {
    clearInterval(timerRef.current)
    timeElapsedRef.current = 0
    typedRef.current = ''
    setTypedText('')
    setPhase('idle')
    setWpm(0)
    setAccuracy(100)
    setCorrectChars(0)
    setIncorrectChars(0)
    setTimeDisplay(newMode === 'timed' ? 60 : 0)
    if (Object.keys(data).length > 0) pickPassage(newDiff, data)
    setTimeout(() => displayRef.current?.focus(), 50)
  }, [mode, difficulty, passages])

  const startTimer = useCallback(() => {
    setPhase('running')
    if (mode === 'timed') {
      let left = 60
      timerRef.current = setInterval(() => {
        left--
        timeElapsedRef.current++
        setTimeDisplay(left)
        const typed = typedRef.current
        const words = typed.trim().split(/\s+/).filter(Boolean).length
        const mins = timeElapsedRef.current / 60
        setWpm(mins > 0 ? Math.round(words / mins) : 0)
        if (left <= 0) finishTest()
      }, 1000)
    } else {
      timerRef.current = setInterval(() => {
        timeElapsedRef.current++
        setTimeDisplay(t => t + 1)
        const typed = typedRef.current
        const words = typed.trim().split(/\s+/).filter(Boolean).length
        const mins = timeElapsedRef.current / 60
        setWpm(mins > 0 ? Math.round(words / mins) : 0)
      }, 1000)
    }
    displayRef.current?.focus()
  }, [mode])

  const finishTest = useCallback(() => {
    clearInterval(timerRef.current)
    const typed = typedRef.current
    const currentPassage = passageRef.current
    const words = typed.trim().split(/\s+/).filter(Boolean).length
    const mins = timeElapsedRef.current / 60
    const finalWpmVal = mins > 0 ? Math.round(words / mins) : 0

    let correct = 0, incorrect = 0
    for (let i = 0; i < typed.length; i++) {
      if (typed[i] === currentPassage[i]) correct++
      else incorrect++
    }
    const acc = typed.length === 0 ? 100 : Math.round((correct / typed.length) * 100)

    setFinalWpm(finalWpmVal)
    setFinalAccuracy(acc)
    setFinalCorrect(correct)
    setFinalIncorrect(incorrect)

    const pb = localStorage.getItem('typingPersonalBest')
      ? parseInt(localStorage.getItem('typingPersonalBest')) : null

    if (!pb) {
      setResultType('baseline')
      localStorage.setItem('typingPersonalBest', finalWpmVal)
      setPersonalBest(finalWpmVal)
    } else if (finalWpmVal > pb) {
      setResultType('newbest')
      localStorage.setItem('typingPersonalBest', finalWpmVal)
      setPersonalBest(finalWpmVal)
      launchConfetti()
    } else {
      setResultType('normal')
    }

    setPhase('results')
  }, [])

  const handleKeyDown = useCallback((e) => {
    if (phase === 'results') return
    e.preventDefault()
    let current = typedRef.current
    const currentPassage = passageRef.current

    if (e.key === 'Backspace') {
      current = current.slice(0, -1)
    } else if (e.key.length === 1) {
      if (current.length >= currentPassage.length) return
      current = current + e.key
    } else return

    typedRef.current = current
    setTypedText(current)

    let correct = 0, incorrect = 0
    for (let i = 0; i < current.length; i++) {
      if (current[i] === currentPassage[i]) correct++
      else incorrect++
    }
    setCorrectChars(correct)
    setIncorrectChars(incorrect)
    const acc = current.length === 0 ? 100 : Math.round((correct / current.length) * 100)
    setAccuracy(acc)

    if (phase === 'idle' && current.length > 0) startTimer()
    if (current === currentPassage) finishTest()
  }, [phase, startTimer, finishTest])

  const launchConfetti = () => {
    const container = document.getElementById('confettiContainer')
    if (!container) return
    container.innerHTML = ''
    const colors = ['#1D73FF', '#6AB4FF', '#4ADE80', '#FDE047', '#F87171', '#34D399']
    for (let i = 0; i < 150; i++) {
      const p = document.createElement('div')
      p.className = 'confetti-piece'
      const w = Math.random() * 12 + 6
      const h = Math.random() * 6 + 4
      p.style.cssText = `
        left:${Math.random() * 100}vw;
        bottom:-20px;
        width:${w}px;
        height:${h}px;
        background:${colors[Math.floor(Math.random() * colors.length)]};
        border-radius:2px;
        animation-duration:${Math.random() * 3 + 2}s;
        animation-delay:${Math.random() * 0.5}s;
        animation-direction:reverse;
      `
      container.appendChild(p)
    }
    setTimeout(() => { if (container) container.innerHTML = '' }, 6000)
  }

  const handleDifficulty = (d) => {
    setDifficulty(d)
    resetAll(mode, d, passages)
  }

  const handleMode = (m) => {
    setMode(m)
    resetAll(m, difficulty, passages)
  }

  const handleStartClick = () => {
    startTimer()
  }

  const handleRestart = () => {
    resetAll(mode, difficulty, passages)
  }

  const formatTime = (t) => {
    const m = Math.floor(t / 60)
    const s = t % 60
    return `${m}:${s.toString().padStart(2, '0')}`
  }

  const renderPassage = () => {
    return passage.split('').map((char, i) => {
      let cls = 'char'
      if (i < typedText.length) {
        cls += typedText[i] === char ? ' correct' : ' incorrect'
      } else if (i === typedText.length) {
        cls += ' cursor'
      }
      return <span key={i} className={cls}>{char}</span>
    })
  }

  useEffect(() => () => clearInterval(timerRef.current), [])

  // ─── RESULTS SCREEN ───
  if (phase === 'results') {
    const isBaseline = resultType === 'baseline'
    const isNewBest = resultType === 'newbest'

    return (
      <div className="app">
        <Header personalBest={personalBest} />
        <div className="results-page">

          {/* Decorative elements */}
          <span className="deco-asterisk">✳</span>
          <span className="deco-star">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <path d="M16 0 L17.5 14.5 L32 16 L17.5 17.5 L16 32 L14.5 17.5 L0 16 L14.5 14.5 Z" fill="hsl(49,85%,70%)"/>
            </svg>
          </span>

          {/* Icon */}
          <div className="results-icon">
            {isNewBest ? (
              <div className="party-icon">🎉</div>
            ) : (
              <div className="check-circle-outer">
                <div className="check-circle-inner">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6L9 17l-5-5"/>
                  </svg>
                </div>
              </div>
            )}
          </div>

          {/* Title */}
          <h2 className="results-title">
            {isBaseline ? 'Baseline Established!' : isNewBest ? 'High Score Smashed!' : 'Test Complete!'}
          </h2>
          <p className="results-subtitle">
            {isBaseline
              ? "You've set the bar. Now the real challenge begins—time to beat it."
              : isNewBest
              ? "You're getting faster. That was incredible typing."
              : 'Solid run. Keep pushing to beat your high score.'}
          </p>

          {/* Stats cards */}
          <div className="results-stats">
            <div className="result-card">
              <span className="result-card-label">WPM:</span>
              <span className="result-card-value">{finalWpm}</span>
            </div>
            <div className="result-card">
              <span className="result-card-label">Accuracy:</span>
              <span className={`result-card-value ${finalAccuracy === 100 ? 'accuracy-green' : 'accuracy-red'}`}>
                {finalAccuracy}%
              </span>
            </div>
            <div className="result-card">
              <span className="result-card-label">Characters</span>
              <span className="result-card-value">
                <span className="green">{finalCorrect}</span>
                <span style={{color:'var(--neutral-500)'}}>/</span>
                <span className="red">{finalIncorrect}</span>
              </span>
            </div>
          </div>

          {/* Button */}
          <button className="btn-go-again" onClick={handleRestart}>
            {isBaseline ? 'Beat This Score' : isNewBest ? 'Beat This Score' : 'Go Again'} ↺
          </button>

        </div>
        <div className="confetti-container" id="confettiContainer" />
        <footer className="attribution">
          Challenge by <a href="https://www.frontendmentor.io?ref=challenge" target="_blank" rel="noreferrer">Frontend Mentor</a>.
          Coded by <a href="#">Enoch</a>.
        </footer>
        </div>
    )
  }

  // ─── MAIN TYPING SCREEN ───
  return (
    <div className="app">
      <Header personalBest={personalBest} />

      <main className="main">

        {/* TOP BAR */}
        <div className="top-bar">
          <div className="stats">
            <div className="stat-item">
              <span className="stat-label">WPM:</span>
              <span className="stat-value">{wpm}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Accuracy:</span>
              <span className={`stat-value ${accuracy < 100 ? 'red' : accuracy === 100 && typedText.length > 0 ? 'green' : ''}`}>
                {accuracy}%
              </span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Time:</span>
              <span className="stat-value blue">{formatTime(timeDisplay)}</span>
            </div>
          </div>

          <div className="controls">
            <div className="control-group">
              <span className="control-label">Difficulty:</span>
              <div className="btn-group">
                {['easy', 'medium', 'hard'].map(d => (
                  <button
                    key={d}
                    className={`btn-control ${difficulty === d ? 'active' : ''}`}
                    onClick={() => handleDifficulty(d)}
                    aria-pressed={difficulty === d}
                  >
                    {d.charAt(0).toUpperCase() + d.slice(1)}
                  </button>
               ))}
              </div>
            </div>
            <div className="control-group">
              <span className="control-label">Mode:</span>
              <div className="btn-group">
                <button className={`btn-control ${mode === 'timed' ? 'active' : ''}`} onClick={() => handleMode('timed')} aria-pressed={mode === 'timed'}>Timed (60s)</button>
                <button className={`btn-control ${mode === 'passage' ? 'active' : ''}`} onClick={() => handleMode('passage')} aria-pressed={mode === 'passage'}>Passage</button>
              </div>
            </div>
          </div>
        </div>

        {/* PASSAGE */}
        <div className="passage-wrapper">
          <div className={phase === 'idle' ? 'passage-blur' : ''}>
            <div
              className="passage-display"
              ref={displayRef}
              tabIndex={0}
              onKeyDown={handleKeyDown}
              role="textbox"
              aria-label={`Typing passage: ${passage}`}
              aria-multiline="true"
            >
              <span aria-hidden="true">
                {renderPassage()}
              </span>
            </div>
            <div className="card-divider" />
            <div className="restart-wrap">
              <button className="btn-restart" onClick={handleRestart}>
                Restart Test ↺
              </button>
            </div>
          </div>

          {/* Start overlay — only shown when idle */}
          {phase === 'idle' && (
            <div className="start-overlay">
              <button className="btn-start-test" onClick={handleStartClick}>
                Start Typing Test
              </button>
              <p className="start-hint">Or click the text and start typing</p>
            </div>
          )}
        </div>

      </main>

      <div className="attribution">
        Challenge by <a href="https://www.frontendmentor.io?ref=challenge" target="_blank" rel="noreferrer">Frontend Mentor</a>.
        Coded by <a href="#">enoch</a>.
      </div>
    </div>
  )
}