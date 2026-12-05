import { type FormEvent, useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  Gift,
  Heart,
  House,
  Image as ImageIcon,
  Info,
  Infinity,
  LockKeyhole,
  Mail,
  Menu,
  Music2,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Sparkles,
  X,
} from 'lucide-react'

const letter = {
  recipient: 'My Favorite Person',
  body: `My love,

Out of all the beautiful things this world has to offer, somehow you became my favorite.

Every little conversation, every smile, and every moment with you makes my world feel warmer and more beautiful.

If I could give you one thing in this life, it would be the ability to see yourself through my eyes. Only then would you understand how special you truly are to me.

You are my favorite notification, my unexpected happiness, my sweetest thought, and the person who makes ordinary days feel extraordinary.

I don't need a perfect love story. I just want a thousand little moments with you.

And if I had to choose again, in every lifetime and every universe, I would still choose you.

Always and forever. 💛`,
  signature: 'With all my love, Yours Truly 💌',
}

const letterPin = '111226'

const playlist = [
  { title: 'Ikaw At Ako', artist: 'TJ Monterde', src: '/tj-ikaw-at-ako.mp3' },
  { title: 'Ikaw At Ako', artist: 'Moira dela Torre & Jason Marvin', src: '/moira-jason-ikaw-at-ako.mp3' },
]

const reasons = [
  ['01', 'You make ordinary days feel like little celebrations.'],
  ['02', 'Your smile is my favorite kind of sunshine.'],
  ['03', 'With you, even the quiet moments feel magical.'],
]

const navItems = [
  { id: 'home', label: 'Home', Icon: House },
  { id: 'memories', label: 'Memories', Icon: Heart },
  { id: 'letter', label: 'Love Letter', Icon: Mail },
  { id: 'gallery', label: 'Gallery', Icon: ImageIcon },
  { id: 'about', label: 'About', Icon: Info },
]

const memoryPhotos = [
  { src: '/memory-01.jpg', caption: 'you' },
  { src: '/memory-02.jpg', caption: 'you are gorgeous' },
  { src: '/memory-03.jpg', caption: 'you are lovely' },
  { src: '/memory-04.jpg', caption: 'you are beautiful' },
  { src: '/memory-05.jpg', caption: 'you are amazing' },
  { src: '/memory-06.jpg', caption: 'you are precious' },
]

const rain = Array.from({ length: 28 }, (_, index) => ({
  id: index,
  left: `${(index * 37) % 103}%`,
  delay: `${(index * 0.41) % 7}s`,
  duration: `${6 + (index % 5)}s`,
  size: `${10 + (index % 4) * 3}px`,
}))

function Burst({ kind = 'heart', count = 12 }: { kind?: string; count?: number }) {
  return (
    <div className={`burst burst-${kind}`} aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <span key={index} style={{ '--i': index } as React.CSSProperties}>{kind === 'kiss' ? '♡' : '✦'}</span>
      ))}
    </div>
  )
}

function Sunflower({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <g fill="#f5cb26" stroke="#a98200" strokeWidth="1.5">
        {Array.from({ length: 16 }, (_, index) => (
          <ellipse key={index} cx="50" cy="21" rx="7.5" ry="17" transform={`rotate(${index * 22.5} 50 50)`} />
        ))}
      </g>
      <circle cx="50" cy="50" r="20" fill="#17160e" stroke="#a98200" strokeWidth="2" />
      <g fill="#f5cb26">
        {Array.from({ length: 36 }, (_, index) => {
          const ring = Math.floor(index / 12)
          const angle = (index % 12) * Math.PI / 6
          const radius = 4 + ring * 5
          return <circle key={index} cx={50 + Math.cos(angle) * radius} cy={50 + Math.sin(angle) * radius} r="1" />
        })}
      </g>
    </svg>
  )
}

function Filmstrip({ position }: { position: 'top' | 'bottom' }) {
  const photos = position === 'top' ? memoryPhotos : [...memoryPhotos].reverse()

  return (
    <div className={`filmstrip filmstrip-${position}`} aria-hidden="true">
      <div className="filmstrip-track">
        {[...photos, ...photos].map((photo, index) => (
          <figure className="film-frame" key={`${position}-${index}`}>
            <img src={photo.src} alt="" />
            <figcaption>{photo.caption} ♡</figcaption>
          </figure>
        ))}
      </div>
    </div>
  )
}

function App() {
  const [loading, setLoading] = useState(true)
  const [unlocked, setUnlocked] = useState(false)
  const [pin, setPin] = useState('')
  const [pinError, setPinError] = useState(false)
  const [incorrectAttempts, setIncorrectAttempts] = useState(0)
  const [clueOpen, setClueOpen] = useState(false)
  const [opened, setOpened] = useState(false)
  const [navOpen, setNavOpen] = useState(false)
  const [typed, setTyped] = useState('')
  const [activeReason, setActiveReason] = useState<number | null>(null)
  const [secret, setSecret] = useState(false)
  const [meter, setMeter] = useState(false)
  const [gift, setGift] = useState(false)
  const [finale, setFinale] = useState(false)
  const [burst, setBurst] = useState<string | null>(null)
  const [kissSent, setKissSent] = useState(false)
  const [music, setMusic] = useState(false)
  const [musicError, setMusicError] = useState<string | null>(null)
  const [currentTrack, setCurrentTrack] = useState(0)
  const [trackProgress, setTrackProgress] = useState(0)
  const [trackDuration, setTrackDuration] = useState(0)
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 2400)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!opened) return
    let index = 0
    const timer = window.setInterval(() => {
      index += 1
      setTyped(letter.body.slice(0, index))
      if (index >= letter.body.length) window.clearInterval(timer)
    }, 22)
    return () => window.clearInterval(timer)
  }, [opened])

  const triggerBurst = (kind: string) => {
    setBurst(kind)
    window.setTimeout(() => setBurst(null), 1200)
  }

  const navigateTo = (id: string) => {
    setNavOpen(false)
    if (!opened && id !== 'home') {
      setOpened(true)
      window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 120)
      return
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const submitPin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (pin.length === 6 && pin === letterPin) {
      setUnlocked(true)
      setPin('')
      setPinError(false)
      return
    }
    setPin('')
    setPinError(true)
    const nextAttempts = incorrectAttempts + 1
    setIncorrectAttempts(nextAttempts)
    if (nextAttempts === 2) setClueOpen(true)
  }

  const appendPinDigit = (digit: string) => {
    setPin((current) => current.length < 6 ? current + digit : current)
    setPinError(false)
  }

  const deletePinDigit = () => {
    setPin((current) => current.slice(0, -1))
    setPinError(false)
  }

  const toggleMusic = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (audio.paused) {
      setMusicError(null)
      try {
        await audio.play()
      } catch {
        setMusicError('Could not play the song. Check that the audio file is available.')
      }
    } else {
      audio.pause()
    }
  }

  const selectTrack = async (index: number) => {
    const audio = audioRef.current
    if (!audio) return

    const nextIndex = (index + playlist.length) % playlist.length
    setCurrentTrack(nextIndex)
    setTrackProgress(0)
    setTrackDuration(0)
    setMusicError(null)
    audio.src = playlist[nextIndex].src
    audio.load()
    try {
      await audio.play()
    } catch {
      setMusicError('Could not play the song. Check that the audio file is available.')
    }
  }

  const seekTrack = (value: number) => {
    const audio = audioRef.current
    if (!audio) return
    audio.currentTime = value
    setTrackProgress(value)
  }

  const formatTime = (seconds: number) => {
    if (!Number.isFinite(seconds)) return '0:00'
    const minutes = Math.floor(seconds / 60)
    const remainder = Math.floor(seconds % 60)
    return `${minutes}:${remainder.toString().padStart(2, '0')}`
  }

  const floatingHearts = useMemo(() => Array.from({ length: finale ? 42 : 22 }, (_, index) => index), [finale])

  return (
    <main className={finale ? 'app finale' : 'app'}>
      <div className="aurora aurora-one" />
      <div className="aurora aurora-two" />
      <div className="sunflower-flourish" aria-hidden="true">
        <img className="sunflower-flourish-one" src="/sunflower-photo.png" alt="" />
        <img className="sunflower-flourish-two" src="/sunflower-photo.png" alt="" />
      </div>
      <div className="grain" />
      <div className="rain" aria-hidden="true">
        {rain.map((drop) => <span key={drop.id} style={{ left: drop.left, animationDelay: drop.delay, animationDuration: drop.duration, fontSize: drop.size }}>♥</span>)}
      </div>
      <div className="sprinkles" aria-hidden="true">{Array.from({ length: 36 }, (_, i) => <i key={i} style={{ '--i': i } as React.CSSProperties} />)}</div>
      {burst && <Burst kind={burst} count={burst === 'confetti' ? 24 : 14} />}

      {loading && (
        <div className="letter-loader" role="status" aria-live="polite">
          <div className="loader-envelope" aria-hidden="true">
            <Mail size={54} strokeWidth={1.15} />
            <Heart className="loader-heart" size={19} fill="currentColor" />
          </div>
          <p className="eyebrow">a little something for you</p>
          <p className="loader-message">Preparing a note from my heart<span className="loading-dots">...</span></p>
          <div className="loader-track" aria-hidden="true"><span /></div>
        </div>
      )}

      <audio
        ref={audioRef}
        src={playlist[0].src}
        preload="none"
        onPlay={() => { setMusic(true); setMusicError(null) }}
        onPause={() => setMusic(false)}
        onLoadedMetadata={(event) => setTrackDuration(event.currentTarget.duration)}
        onTimeUpdate={(event) => setTrackProgress(event.currentTarget.currentTime)}
        onEnded={() => void selectTrack(currentTrack + 1)}
        onError={() => setMusicError('The song file could not be loaded.')}
      />

      {!unlocked ? (
        <section className="password-screen" aria-labelledby="pin-title">
          <div className="password-card">
            <div className="password-lock-mark"><LockKeyhole size={24} /></div>
            <p className="eyebrow">just between us</p>
            <h1 id="pin-title">Our <em>Love Story</em></h1>
            <p className="password-description">Please enter your 6-digit PIN to continue.</p>
            <p className="password-clue">Think of the day our story began ♡</p>
            <form
              className="password-form"
              onSubmit={submitPin}
              onKeyDown={(event) => {
                if (/^\d$/.test(event.key)) {
                  event.preventDefault()
                  appendPinDigit(event.key)
                } else if (event.key === 'Backspace' || event.key === 'Delete') {
                  event.preventDefault()
                  deletePinDigit()
                }
              }}
            >
              <label className={`pin-display ${pinError ? 'has-error' : ''}`} htmlFor="letter-pin">
                <span className="pin-indicators" aria-hidden="true">
                  {Array.from({ length: 6 }, (_, index) => (
                    <span className={`pin-dot ${index < pin.length ? 'is-filled' : ''}`} key={index} />
                  ))}
                </span>
                <input
                  aria-describedby={pinError ? 'pin-error' : undefined}
                  aria-invalid={pinError}
                  aria-label="Enter 6-digit PIN"
                  autoComplete="off"
                  autoFocus
                  className="pin-capture"
                  id="letter-pin"
                  inputMode="none"
                  maxLength={6}
                  pattern="[0-9]{6}"
                  readOnly
                  type="text"
                  value={pin}
                />
              </label>
              <div className="pin-pad" role="group" aria-label="PIN keypad">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((digit) => (
                  <button className="pin-key" key={digit} onClick={() => appendPinDigit(String(digit))} type="button" aria-label={`Enter digit ${digit}`}>
                    {digit}
                  </button>
                ))}
                <button className="pin-key pin-delete" onClick={deletePinDigit} type="button" aria-label="Delete last digit">⌫</button>
                <button className="pin-key" onClick={() => appendPinDigit('0')} type="button" aria-label="Enter digit 0">0</button>
                <button className="pin-key pin-submit" type="submit" aria-label="Submit PIN" disabled={pin.length !== 6}><ArrowRight size={25} /></button>
              </div>
              {pinError && <p className="password-error" id="pin-error" role="alert">That PIN isn't right. Please try again.</p>}
            </form>
            <p className="password-hint">A little key to our story ♡</p>
          </div>
          {clueOpen && (
            <div
              className="pin-clue-backdrop"
              onClick={(event) => {
                if (event.target === event.currentTarget) setClueOpen(false)
              }}
            >
              <div aria-labelledby="pin-clue-title" aria-modal="true" className="pin-clue-card" role="dialog">
                <button aria-label="Close clue" className="pin-clue-close" onClick={() => setClueOpen(false)} type="button">
                  <X size={19} />
                </button>
                <span aria-hidden="true" className="pin-clue-heart">♡</span>
                <p className="eyebrow">a little hint</p>
                <h2 id="pin-clue-title">CLUE : this is how us started?</h2>
                <button className="pin-clue-dismiss" onClick={() => setClueOpen(false)} type="button">Got it ♡</button>
              </div>
            </div>
          )}
        </section>
      ) : (
        <>
          {opened && (
            <header className="topbar">
              <a className="brand" href="#home" onClick={(event) => { event.preventDefault(); navigateTo('home') }}>
                <span className="brand-mark"><Heart size={27} /></span>
                <span className="brand-copy"><strong>Our <em>Love Story</em></strong><small>GOLDEN MEMORIES <b>♥</b></small></span>
              </a>
              <nav className={`site-nav ${navOpen ? 'is-open' : ''}`} aria-label="Main navigation">
                {navItems.map(({ id, label, Icon }, index) => (
                  <a key={id} className={!opened && index === 0 ? 'active' : ''} href={`#${id}`} onClick={(event) => { event.preventDefault(); navigateTo(id) }}>
                    <Icon size={16} fill={id === 'memories' ? 'currentColor' : 'none'} />
                    {label}
                  </a>
                ))}
              </nav>
              <div className="top-actions">
                <button className="menu-toggle" onClick={() => setNavOpen(!navOpen)} aria-label={navOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={navOpen}>{navOpen ? <X size={19} /> : <Menu size={19} />}</button>
              </div>
            </header>
          )}

          {!opened ? (
            <section className="welcome" id="home">
              <div className="welcome-glow" />
              <Filmstrip position="top" />
              <Filmstrip position="bottom" />
              <div className="welcome-sunflower"><img src="/sunflower-photo.png" alt="" aria-hidden="true" /></div>
              <div className="welcome-copy-block">
                <h1><span className="title-kicker">Our</span><em>Love Story</em></h1>
                <p className="welcome-copy">A thousand miles,<br /><em>but my love for you is infinite. ♡</em></p>
                <button className="primary-btn" onClick={() => setOpened(true)}><Mail size={18} /> Open My Love Letter <span>→</span></button>
              </div>
              <div className="welcome-side-note" aria-hidden="true">Together<br />Forever <span>♡</span></div>
              <div className="welcome-checklist" aria-hidden="true"><span>✓ Explore</span><span>✓ Remember</span><span>✓ Love Always</span></div>
              <div className="scroll-hint"><ArrowDown size={14} /> scroll down</div>
            </section>
          ) : (
            <>
              <section className="hero" id="home">
                <div className="hero-copy">
                  <p className="eyebrow">dear {letter.recipient.toLowerCase()}</p>
                  <h1>Some feelings are<br /><em>too beautiful</em><br />for ordinary words.</h1>
                  <p>So I made you a little corner of the universe — filled with every soft thought, sweet memory, and reason I adore you.</p>
                  <div className="hero-actions">
                    <button className="text-btn" onClick={() => document.getElementById('letter')?.scrollIntoView({ behavior: 'smooth' })}>Read my letter <ArrowDown size={16} /></button>
                    <button className="kiss-btn" onClick={() => { setKissSent(true); triggerBurst('kiss') }}>Send a kiss 💋</button>
                  </div>
                  {kissSent && <p className="kiss-note">A thousand kisses, just for you! 💋</p>}
                </div>
                <div className="hero-card">
                  <div className="orbit orbit-one" /><div className="orbit orbit-two" />
                  <div className="hero-photo-frame">
                    <img src="/love-photo.png" alt="A beautiful portrait of my favorite person" />
                    <span className="photo-shine" />
                  </div>
                  <span className="hero-note">you are<br /><strong>my favorite</strong><br />kind of magic</span>
                  <span className="photo-caption"><Heart size={12} fill="currentColor" /> captured with love</span>
                </div>
              </section>

              <section className="letter-section" id="letter">
                <div className="section-label"><span>01</span><i /> the letter</div>
                <div className="letter-player-slot">
                  <div className="music-player" aria-label="Music player">
                    <div className="music-player-card">
                      <div className="music-player-art" aria-hidden="true">
                        <span className="music-art-ring"><Heart size={26} fill="currentColor" /></span>
                      </div>
                      <div className="music-player-track">
                        <strong>{playlist[currentTrack].title}</strong>
                        <span>{playlist[currentTrack].artist}</span>
                      </div>
                    </div>
                    <div className="music-player-controls">
                      <button className="music-player-nav" onClick={() => void selectTrack(currentTrack - 1)} aria-label="Previous song"><SkipBack size={16} /></button>
                      <button className="music-player-icon" onClick={toggleMusic} aria-label={music ? 'Pause music' : 'Play music'}>
                        {music ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
                      </button>
                      <button className="music-player-nav" onClick={() => void selectTrack(currentTrack + 1)} aria-label="Next song"><SkipForward size={16} /></button>
                    </div>
                    <div className="music-player-main">
                      <div className="music-player-progress">
                        <span>{formatTime(trackProgress)}</span>
                        <input
                          type="range"
                          min="0"
                          max={trackDuration || 0}
                          step="0.1"
                          value={Math.min(trackProgress, trackDuration || 0)}
                          onChange={(event) => seekTrack(Number(event.target.value))}
                          aria-label="Seek through song"
                        />
                        <span>{formatTime(trackDuration)}</span>
                      </div>
                      <div className="music-player-list" aria-label="Choose song">
                        {playlist.map((track, index) => (
                          <button
                            key={track.artist}
                            className={index === currentTrack ? 'active' : ''}
                            onClick={() => void selectTrack(index)}
                          >
                            <span>{index === currentTrack ? 'Now playing' : 'Play'}</span>
                            {index + 1}. {track.artist.split(' & ')[0]}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                  {musicError && <div className="music-error" role="alert">{musicError}<button onClick={() => setMusicError(null)} aria-label="Dismiss music error">×</button></div>}
                </div>
                <article className="letter-card">
                  <div className="letter-top"><span>TO: {letter.recipient.toUpperCase()}</span><span>12.11.26</span></div>
                  <h2>To My Favorite Person <span>💛</span></h2>
                  <div className="letter-body">{typed.split('\n').map((line, index) => line ? <p key={index}>{line}</p> : <div className="letter-gap" key={index} />)}</div>
                  <div className="signature">{letter.signature}</div>
                  <div className="letter-stamp"><Sunflower className="stamp-sunflower" /></div>
                </article>
              </section>

              <section className="memory-section" id="memories">
                <div className="memory-photo-card">
                  <img src="/memories-collage.jpg" alt="A collage of six favorite photos" />
                  <span className="memory-photo-label"><Heart size={12} fill="currentColor" /> our memories</span>
                </div>
                <div className="memory-copy">
                  <div className="section-label"><span>♡</span><i /> a little memory</div>
                  <h2>Every version<br /><em>of you.</em></h2>
                  <p>Soft mornings, sleepy smiles, and all the tiny moments I wish I could keep in a little glass jar.</p>
                  <span className="memory-signature">I adore you, endlessly.</span>
                </div>
              </section>

              <section className="gallery-section" id="gallery">
                <div className="section-label"><span>02</span><i /> the gallery</div>
                <div className="gallery-heading"><h2>Golden <em>memories</em></h2><p>A few little moments<br />I want to keep forever.</p></div>
                <div className="gallery-grid">
                  {memoryPhotos.map((photo, index) => (
                    <figure className="gallery-photo" key={photo.src}>
                      <img src={photo.src} alt={`Favorite memory ${index + 1}`} />
                      <figcaption>{photo.caption} ♡</figcaption>
                    </figure>
                  ))}
                </div>
              </section>

              <section className="reasons-section" id="reasons">
                <div className="section-label"><span>03</span><i /> little reasons</div>
                <div className="section-heading"><h2>Three of a million<br /><em>reasons why.</em></h2><p>Tap each card to turn it over.<br />There is always more to discover.</p></div>
                <div className="reason-grid">
                  {reasons.map(([number, text], index) => <button key={number} className={`reason-card ${activeReason === index ? 'flipped' : ''}`} onClick={() => setActiveReason(activeReason === index ? null : index)}><span className="reason-front"><b>{number}</b><Heart size={25} fill="currentColor" /><strong>{text}</strong><small>tap to flip ↗</small></span><span className="reason-back"><Heart size={30} fill="currentColor" /><strong>And I would choose you<br />every single time. 💛</strong></span></button>)}
                </div>
              </section>

              <section className="features-section" id="surprise">
                <div className="feature-card secret-card">
                  <span className="feature-icon"><LockKeyhole size={21} /></span><p className="eyebrow">just between us</p><h3>A secret<br /><em>message</em></h3>
                  <p className="feature-description">{secret ? 'You are the sweetest plot twist my heart never saw coming. I love the way you make everything feel like home. 🔐' : 'There is something hidden here, waiting only for you.'}</p>
                  <button className="outline-btn" onClick={() => { setSecret(true); triggerBurst('sparkle') }}>{secret ? 'You found it ♡' : 'Unlock my heart'} <Sparkles size={16} /></button>
                </div>
                <div className="feature-card meter-card">
                  <span className="feature-icon"><Infinity size={24} /></span><p className="eyebrow">a very scientific study</p><h3>Love<br /><em>meter</em></h3>
                  <div className="meter"><div className={meter ? 'meter-fill full' : 'meter-fill'} /><span>{meter ? '∞%' : '0%'}</span></div>
                  <button className="outline-btn" onClick={() => { setMeter(true); triggerBurst('heart') }}>{meter ? 'Infinite love ♡' : 'Measure my love'} <Heart size={16} /></button>
                </div>
                <div className="feature-card gift-card">
                  <span className="feature-icon"><Gift size={21} /></span><p className="eyebrow">one last surprise</p><h3>Open the<br /><em>gift</em></h3>
                  <div className={`gift-visual ${gift ? 'gift-open' : ''}`}><div className="gift-lid" /><div className="gift-box"><span>♡</span></div></div>
                  <button className="outline-btn" onClick={() => { setGift(true); triggerBurst('confetti') }}>{gift ? 'A gift from my heart' : 'Open it'} <Gift size={16} /></button>
                </div>
              </section>

              <section className="finale-section" id="about">
                <div className="finale-orb">♡</div>
                <p className="eyebrow">the only thing I know for sure</p>
                <h2>In a world full of temporary things,<br /><em>I hope we become something<br />that lasts forever.</em> 💛</h2>
                {gift && <p className="final-message">No matter what happens, you'll always have a special place in my heart. 💛</p>}
                <button className="primary-btn finale-btn" onClick={() => { setFinale(true); triggerBurst('confetti') }}><Heart size={17} fill="currentColor" /> Forever With You <Infinity size={19} /></button>
              </section>

              <footer><span>made with every beat of my heart</span><span>♡</span><span>always yours</span></footer>
            </>
          )}

          <button className="floating-heart" onClick={() => triggerBurst('heart')} aria-label="Send hearts"><Heart size={22} fill="currentColor" /></button>
          {finale && <div className="grand-finale"><div className="grand-heart">♥</div><p>I LOVE YOU</p><button onClick={() => setFinale(false)}>keep this moment ♡</button></div>}
        </>
      )}
    </main>
  )
}

export default App
