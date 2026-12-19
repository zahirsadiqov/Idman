import test from 'node:test'
import assert from 'node:assert/strict'
import { dateOptions, dayKey, fixtures } from '../src/services/scoreboard.js'

test('Təqvim Bakı vaxtı ilə yeni il sərhədini keçir', () => {
  const now = new Date('2026-12-31T20:00:00Z')
  const days = dateOptions(now)
  assert.equal(days.length, 7)
  assert.equal(days[1].id, '20261231')
  assert.equal(days[1].label, '31 dekabr')
  assert.equal(days[2].id, '20270101')
  assert.equal(days[2].label, 'Bu gün')
  assert.equal(days[3].label, '2 yanvar')
  assert.equal(dayKey(new Date(now.getTime() - 1)), '20261231')
})

test('Gecə oyunu yalnız aid olduğu günə düşür və ev komandası əvvəl göstərilir', () => {
  const competitors = [
    { homeAway: 'away', team: { displayName: 'GSW' }, score: '123' },
    { homeAway: 'home', team: { displayName: 'LAL' }, score: '116' },
  ]
  const event = {
    id: '1', date: '2026-12-18T20:30:00Z',
    status: { type: { state: 'post' } }, competitions: [{ competitors }],
  }
  const data = { events: [event, { date: event.date }, { date: 'unknown' }] }
  const games = fixtures(data, { id: '20261219' })
  assert.equal(games.length, 1)
  assert.equal(games[0].home.name, 'LAL')
  assert.equal(games[0].away.score, '123')
  assert.equal(games[0].time, '00:30')
  assert.equal(games[0].status, 'Bitib')
  assert.deepEqual(fixtures(data, { id: '20261218' }), [])
})
