import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { channels } from '../src/data/channels.js'
import { featured, videos } from '../src/data/videos.js'
import { sports } from '../src/data/sports.js'
import { matches } from '../src/utils/search.js'

test('Kanal və videoların yaddaş açarları unikaldır', () => {
  const keys = [...channels, ...videos].map(item => item.id)
  assert.equal(new Set(keys).size, keys.length)
})

test('Bütün kartların faylları və kanal ünvanları mövcuddur', () => {
  for (const item of channels) {
    if (item.logo) assert.ok(existsSync('public/channels/' + item.logo), item.name)
    assert.equal(new URL(item.url).protocol, 'https:')
  }
  for (const video of videos) {
    assert.ok(existsSync('public/images/videos/' + video.id + '.webp'), video.title)
  }
  for (const { hero } of featured) {
    assert.ok(existsSync('public/images/' + hero.image + '.webp'), hero.image)
  }
})

test('Hər idman növünün həm kanalı, həm də videosu var', () => {
  for (const { id } of sports) {
    assert.ok(channels.some(channel => channel.sports.includes(id)))
    assert.ok(videos.some(video => video.sport === id))
  }
})

test('Axtarış Azərbaycan hərfləri, fərqli boşluqlar və alternativ adlarla işləyir', () => {
  assert.ok(channels.some(channel => matches(channel, 'idmantv')))
  assert.ok(videos.some(video => matches(video, 'QARABAG NEFTCI')))
  assert.ok(videos.some(video => matches(video, 'Barselona')))
  assert.ok(!videos.some(video => matches(video, 'gimnastika')))
})
