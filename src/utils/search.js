import { sportName } from '../data/sports.js'

export function normalize(value) {
  return value.toLowerCase().normalize('NFD')
    .replace(/\p{M}/gu, '').replaceAll('ə', 'e').replaceAll('ı', 'i')
    .replace(/[^a-z0-9\p{L}]/gu, '')
}

export function matches(item, query) {
  const fields = [item.name, item.title, item.competition, item.source, item.country,
    item.keywords, sportName(item.sport), ...item.sports?.map(sportName) ?? []]
  return normalize(fields.join(' ')).includes(normalize(query))
}
