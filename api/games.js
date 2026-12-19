import { dateOptions, getGames } from '../src/services/scoreboard.js'

export default async function games(req, res) {
  const id = new URL(req.url, 'http://localhost').searchParams.get('date')
  const day = dateOptions().find(option => option.id === id)
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  if (!day || req.method !== 'GET') {
    res.writeHead(400).end(JSON.stringify({ error: 'Tarix düzgün deyil' }))
    return
  }

  try {
    const result = await getGames(day, AbortSignal.timeout(12000))
    res.setHeader('Cache-Control', result.failed.length ? 'no-store' : 'public, max-age=45')
    res.end(JSON.stringify(result))
  } catch {
    res.writeHead(502).end(JSON.stringify({ error: 'Oyunlar yüklənmədi' }))
  }
}
