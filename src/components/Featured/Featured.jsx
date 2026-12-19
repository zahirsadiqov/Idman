import { useRef, useState } from 'react'
import {
  IconBallBasketball, IconBallTennis, IconCalendarEvent, IconChevronLeft, IconChevronRight,
  IconHelmet, IconMapPin, IconPlayerPlayFilled,
} from '@tabler/icons-react'
import { featured } from '../../data/videos'
import BookmarkButton from '../Common/BookmarkButton'
import './Featured.css'

function LeagueIcon({ sport }) {
  if (sport === 'football') {
    return (
      <svg width="25" height="24" viewBox="96 0 235 218" aria-hidden="true">
        <path fill="#ff4848" d="M152.24 172.76c0-6 2.4-12.48 6.72-18.72L267.18 0h62.63L208.4 172.76h54.71l-84.94 43.19-18.24-23.27c-5.04-6.48-7.68-12.96-7.68-19.92m-48.23-87.82L162.8 0h56.87l-73.18 104.14H194l-73.9 37.67-14.88-18.96c-5.28-6.96-7.68-12.24-7.68-19.44 0-6.48 2.4-12.72 6.48-18.48" />
      </svg>
    )
  }
  const Icon = { basketball: IconBallBasketball, tennis: IconBallTennis, f1: IconHelmet }[sport]
  return <Icon size={24} color="var(--lime)" />
}

export default function Featured({ open, bookmarks }) {
  const [index, setIndex] = useState(0)
  const start = useRef(null)
  const video = featured[index]
  const { hero } = video

  function move(step) {
    setIndex(current => (current + step + featured.length) % featured.length)
  }

  function swipe(event) {
    if (!start.current) return
    const { clientX, clientY } = event.changedTouches[0]
    const dx = clientX - start.current.clientX
    const dy = clientY - start.current.clientY
    if (Math.abs(dx) > Math.max(45, Math.abs(dy))) move(dx < 0 ? 1 : -1)
    start.current = null
  }

  return (
    <section className={'featured ' + hero.image} aria-label="Seçilmiş yarışlar"
      onTouchStart={event => { start.current = event.touches[0] }} onTouchEnd={swipe}>
      <img key={hero.image} className="hero-art" alt="" src={'/images/' + hero.image + '.webp'} fetchPriority="high" />
      <div className="hero-shade" />
      <div className="hero-copy" aria-live="polite" key={video.id}>
        <div className="league"><LeagueIcon sport={video.sport} />{video.competition}
          <span className="separator" />{hero.round}
        </div>
        <h1 aria-label={video.title}>
          <span>{hero.lines[0]}{!hero.race && <em>VS</em>}</span>
          <span>{hero.lines[1]}</span>
        </h1>
        <div className="match-meta">
          <span><IconCalendarEvent />{video.date}</span>
          <span><IconMapPin />{hero.venue}</span>
        </div>
        <div className="hero-actions">
          <button className="primary" onClick={() => open(video)}><IconPlayerPlayFilled size={20} /> İcmalı izlə</button>
          <BookmarkButton item={video} {...bookmarks} />
        </div>
      </div>
      <div className="slide-dots">
        {featured.map((entry, number) => (
          <button key={entry.id} aria-label={entry.title} aria-current={number === index} onClick={() => setIndex(number)} />
        ))}
      </div>
      <div className="slide-arrows">
        <button aria-label="Əvvəlki slayd" className="icon-button" onClick={() => move(-1)}><IconChevronLeft /></button>
        <button aria-label="Növbəti slayd" className="icon-button" onClick={() => move(1)}><IconChevronRight /></button>
      </div>
    </section>
  )
}
