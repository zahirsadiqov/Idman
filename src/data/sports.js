export const sports = [
  { id: 'football', name: 'Futbol' },
  { id: 'basketball', name: 'Basketbol' },
  { id: 'mma', name: 'MMA' },
  { id: 'f1', name: 'Formula 1' },
  { id: 'tennis', name: 'Tennis' },
  { id: 'volleyball', name: 'Voleybol' },
]

export function sportName(id) {
  return sports.find(sport => sport.id === id)?.name
}
