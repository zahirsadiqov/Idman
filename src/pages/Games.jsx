import { useEffect, useState } from 'react'
import { IconCalendarEvent, IconClock, IconExternalLink } from '@tabler/icons-react'
import { dateOptions, getGames, leagues } from '../services/scoreboard'
import { channels } from '../data/channels'
import Empty from '../components/Common/Empty'
import Heading from '../components/Common/Heading'
import './Games.css'

function Team({ item }) {
  return (
    <span className="team">
      {item.name}
      {item.logo && <img src={item.logo} loading="lazy" alt="" onError={event => { event.currentTarget.hidden = true }} />}
    </span>
  )
}

function Game({ game }) {
  const { home, away, href, status, time } = game
  const score = status === 'Canlı' || status === 'Bitib'
  return (
    <a className="game" href={href} target="_blank" rel="noreferrer">
      <Team item={home} />
      <span className="game-time">
        {score ? home.score + ' – ' + away.score : time}
        {status && <small className={status === 'Canlı' ? 'live' : ''}>{status}</small>}
      </span>
      <Team item={away} />
      {href && <IconExternalLink size={17} />}
    </a>
  )
}

export default function Games() {
  const [dates] = useState(dateOptions)
  const [day, setDay] = useState(dates[2])
  const [revision, refresh] = useState(0)
  const [results, setResults] = useState(null)
  const [filter, setFilter] = useState('')
  useEffect(() => {
    const controller = new AbortController()
    setResults(null)
    async function load() {
      const { signal } = controller
      try {
        const response = await fetch('/api/games?date=' + day.id, { signal })
        if (!response.ok) throw new Error('Cədvəl yüklənmədi')
        const next = await response.json()
        if (!signal.aborted) setResults(next)
      } catch {
        // Statik hostinqdə API modulu olmadıqda birbaşa mənbəni yoxla.
        if (signal.aborted) return
        const next = await getGames(day, signal)
        if (!signal.aborted) setResults(next)
      }
    }
    load()
    const timer = setInterval(load, 90000)
    return () => {
      clearInterval(timer)
      controller.abort()
    }
  }, [day, revision])
  const groups = results?.groups.filter(group => !filter || filter === group.name)
  const failed = results?.failed.filter(name => !filter || filter === name)
  return (
    <div className="page games">
      <div className="page-header">
        <h1 className="page-title">Oyunlar</h1>
        <select value={filter} onChange={event => setFilter(event.target.value)} aria-label="Liqanı seç">
          <option value="">Bütün liqalar</option>
          {leagues.map(([id, name]) => <option key={id}>{name}</option>)}
        </select>
      </div>
      <div className="dates filters">
        {dates.map(entry => <button key={entry.id} onClick={() => setDay(entry)} aria-pressed={entry === day} aria-label={entry.label}>
          <span>{entry.label}</span>
          <strong>{Number(entry.id.slice(6))}</strong>
          <small>{entry.label === 'Bu gün' ? 'Bu gün' : entry.label.split(' ')[1].slice(0, 3)}</small>
        </button>)}
      </div>
      <div className="games-source muted">
        <IconClock size={17}/> Bakı vaxtı
        <a className="text-link" href="https://www.espn.com/" target="_blank" rel="noreferrer">ESPN <IconExternalLink size={15}/></a>
      </div>
      <div className="scores" aria-live="polite">
        {!results && <div role="status" className="empty">Oyunlar yüklənir…</div>}
        {groups?.map(group => (
          <section key={group.name}>
            <h3>{group.name}</h3>
            {group.games.map(game => <Game key={game.id} game={game} />)}
          </section>
        ))}
        {failed?.length > 0 && <div className="empty">
          <p>Bu liqalar üzrə məlumat tam yüklənmədi — {failed.join(', ')}.</p>
          <button className="text-link" onClick={() => refresh(value => value + 1)}>Yenidən yoxla</button>
        </div>}
        {groups?.length === 0 && failed.length === 0 && <Empty href="">Bu gün üçün oyun tapılmadı.</Empty>}
      </div>
      <section>
        <Heading icon={IconCalendarEvent}>TV proqramı</Heading>
        <div className="guide-links">
          {channels.filter(channel => channel.guide).map(channel => (
            <a key={channel.id} className="secondary" href={channel.guide} target="_blank" rel="noreferrer">
              {channel.name}<IconExternalLink size={16} />
            </a>
          ))}
        </div>
      </section>
    </div>
  )
}
