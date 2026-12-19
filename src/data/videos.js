// Video id-ləri yayımçıların rəsmi YouTube kanallarındandır.
export const videos = [
  {
    id: 'xZ6AbaFoMxw', title: 'Qarabağ – Neftçi', sport: 'football',
    competition: 'Misli Premyer Liqası', source: 'CBC Sport', date: '17 oktyabr 2026',
  },
  {
    id: 'G6go_js-qoU', title: 'Lakers – Warriors', sport: 'basketball',
    competition: 'NBA', source: 'NBA', date: '3 aprel 2025',
    watch: 'https://www.nba.com/game/gsw-vs-lal-0022401117',
    hero: { image: 'nba', lines: ['LA LAKERS', 'GS WARRIORS'], venue: 'Crypto.com Arena', round: 'Müntəzəm mövsüm' },
  },
  {
    id: 'ajzQj7bjSWE', title: 'Monako Qran-prisi', sport: 'f1',
    competition: 'Formula 1', source: 'Formula 1', date: '25 may 2025',
    watch: 'https://www.formula1.com/en/video/race-highlights-2025-monaco-grand-prix.1833107625451846173',
    hero: { image: 'monaco', lines: ['MONAKO', 'QRAN-PRİSİ'], venue: 'Monte-Karlo', round: '8-ci mərhələ', race: true },
  },
  {
    id: 'iCuWMr0BOIk', title: 'Maxaçev – Oliveyra', sport: 'mma',
    competition: 'UFC 280', source: 'UFC Eurasia', date: '22 oktyabr 2022',
    keywords: 'Makhachev Oliveira Islam Charles',
  },
  {
    id: 'k2hXVxvZP7E', title: 'Real Madrid – Barcelona', sport: 'football',
    competition: 'LaLiga EA Sports', source: 'LaLiga', date: '26 oktyabr 2025',
    watch: 'https://www.laliga.com/videos/resumen-y-goles-del-real-madrid-fc-barcelona-elclasico-octubre-2025',
    keywords: 'El Klasiko Clásico Barselona Mbappé Yamal',
    hero: { image: 'clasico', lines: ['REAL MADRID', 'BARCELONA'], venue: 'Santiago Bernabéu', round: '10-cu tur' },
  },
  {
    id: 'eRbTHj2KLro', title: 'Sinner – Alkaras', sport: 'tennis',
    competition: 'Uimbldon', source: 'Wimbledon', date: '13 iyul 2025',
    keywords: 'Alcaraz Jannik Carlos',
    hero: { image: 'tennis', lines: ['SINNER', 'ALCARAZ'], venue: 'London', round: 'Final' },
  },
  {
    id: '0w2XMAprDoE', title: 'Türkiyə – İtaliya', sport: 'volleyball',
    source: 'Volleyball World', competition: 'Dünya çempionatı', date: '7 sentyabr 2025',
  },
  {
    id: 'cZuKoVpIc9E', title: 'Mançester Siti – Liverpul', sport: 'football',
    competition: 'Premyer Liqa', source: 'Manchester City', date: '9 noyabr 2025',
    watch: 'https://www.mancity.com/citytv/mens/longer-highlights-202526-manchester-city-liverpool-63898323',
    keywords: 'Manchester City Liverpool',
  },
]

export const featured = ['clasico', 'nba', 'monaco', 'tennis'].map(
  image => videos.find(video => video.hero?.image === image),
)
