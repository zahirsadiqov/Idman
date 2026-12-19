export const leagues = [
  ['soccer/eng.1', 'Premyer Liqa'],
  ['soccer/esp.1', 'LaLiga'],
  ['soccer/ita.1', 'A Seriyası'],
  ['soccer/ger.1', 'Bundesliqa'],
  ['soccer/fra.1', 'Liq 1'],
  ['soccer/tur.1', 'Super Liqa'],
  ['soccer/uefa.champions', 'Çempionlar Liqası'],
  ['basketball/nba', 'NBA'],
]

const zone = 'Asia/Baku'
const dayFormat = new Intl.DateTimeFormat('en-GB', {
  timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit',
})
const clock = new Intl.DateTimeFormat('en-GB', { timeZone: zone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
const months = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avqust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr']

export function dayKey(date) {
  const parts = Object.fromEntries(dayFormat.formatToParts(date).map(({ type, value }) => [type, value]))
  return parts.year + parts.month + parts.day
}

export function dateOptions(now = new Date()) {
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(now.getTime() + (index - 2) * 86400000)
    const id = dayKey(date)
    const label = Number(id.slice(6)) + ' ' + months[Number(id.slice(4, 6)) - 1]
    return { date, id, label: index === 2 ? 'Bu gün' : label }
  })
}

function team(entry) {
  return {
    name: entry.team.shortDisplayName || entry.team.displayName,
    logo: entry.team.logo,
    score: entry.score,
  }
}

export function fixtures(data, day) {
  return data.events.flatMap(event => {
    const date = new Date(event.date)
    if (!Number.isFinite(date.getTime()) || dayKey(date) !== day.id) return []
    const competition = event.competitions?.[0]
    const home = competition?.competitors?.find(item => item.homeAway === 'home')
    const away = competition?.competitors?.find(item => item.homeAway === 'away')
    if (!home?.team || !away?.team) return []
    const type = event.status?.type
    const href = event.links?.find(link => link.href?.startsWith('https://www.espn.com/'))?.href
    const unusual = { STATUS_CANCELED: 'Ləğv edildi', STATUS_POSTPONED: 'Təxirə salındı', STATUS_DELAYED: 'Gecikir' }
    return [{
      id: event.id, home: team(home), away: team(away), href,
      status: unusual[type?.name] || ({ in: 'Canlı', post: 'Bitib' }[type?.state]),
      time: clock.format(date),
    }]
  })
}

const cache = new Map()

async function fetchDay(path, date, signal) {
  const url = 'https://site.api.espn.com/apis/site/v2/sports/' + path + '/scoreboard?dates=' + date
  const cached = cache.get(url)
  if (cached && Date.now() - cached.at < 60000) return cached.data

  const response = await fetch(url, { signal: AbortSignal.any([signal, AbortSignal.timeout(10000)]) })
  if (!response.ok) throw new Error('ESPN ' + response.status)
  const data = await response.json()
  if (!Array.isArray(data.events)) throw new Error('Oyun siyahısı alınmadı')
  for (const [key, entry] of cache) {
    if (Date.now() - entry.at > 60000) cache.delete(key)
  }
  cache.set(url, { data, at: Date.now() })
  return data
}

export async function getGames(day, signal) {
  // ESPN günü ABŞ vaxtı ilə qruplaşdırır. Bakıdakı səhər oyunları əvvəlki günə düşə bilər.
  const start = dayKey(new Date(day.date.getTime() - 86400000))
  const results = await Promise.all(leagues.map(async ([path, name]) => {
    const requests = await Promise.allSettled([start, day.id].map(date => fetchDay(path, date, signal)))
    const games = new Map()
    for (const request of requests) {
      if (request.status === 'fulfilled') {
        for (const game of fixtures(request.value, day)) games.set(game.id, game)
      }
    }
    return { name, games: [...games.values()], incomplete: requests.some(request => request.status === 'rejected') }
  }))
  return {
    groups: results.filter(group => group.games.length),
    failed: results.filter(group => group.incomplete).map(group => group.name),
  }
}
