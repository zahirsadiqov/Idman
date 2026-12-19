const multisport = ['football', 'basketball', 'tennis', 'volleyball']
const all = [...multisport, 'mma', 'f1']
const club = ['football', 'basketball', 'volleyball']

// Rəsmi pleyeri olmayan kanallar istifadəçini birbaşa yayımçıya yönləndirir.
export const channels = [
  {
    id: 'cbc', name: 'CBC Sport', country: 'Azərbaycan', sports: club,
    logo: 'cbc.webp', color: '#205fa7', width: '42%',
    url: 'https://cbcsport.az/', guide: 'https://cbcsport.az/teleproqram/',
    more: 'https://www.youtube.com/channel/UCYxk3XRMeFF0HBTrKZhedxw/streams',
    keywords: 'Premyer Liqa Qarabağ Neftçi',
  },
  {
    id: 'idman', name: 'İdman TV', country: 'Azərbaycan', sports: all,
    logo: 'idman.webp', color: '#158d66', width: '68%',
    url: 'https://www.aztv.az/live-tv/idmantv',
    more: 'https://www.youtube.com/channel/UCT5ztSm0LfTNkde7wzq0Faw/streams',
  },
  {
    id: 'bein', name: 'beIN SPORTS Haber', country: 'Türkiyə', sports: multisport,
    logo: 'bein.svg', color: '#8839b4', width: '78%',
    url: 'https://beinsports.com.tr/canli-yayin', youtube: 'i7UpPgxfZZ8',
    guide: 'https://beinsports.com.tr/canli-yayin', keywords: 'Süper Lig',
  },
  {
    id: 'trt', name: 'TRT Spor', country: 'Türkiyə', sports: multisport,
    logo: 'trt.svg', color: '#79992c', width: '72%',
    url: 'https://www.trtspor.com.tr/canli-yayin-izle/trt-spor',
    guide: 'https://www.trtspor.com.tr/yayin-akisi/trt-spor',
  },
  {
    id: 'sky', name: 'Sky Sports', country: 'Böyük Britaniya', sports: ['football', 'f1', 'tennis'],
    logo: 'sky.svg', color: '#2857ba', width: '74%',
    url: 'https://www.skysports.com/watch', guide: 'https://www.skysports.com/watch/sport-on-sky',
    keywords: 'Premier League',
  },
  {
    id: 'espn', name: 'ESPN', country: 'ABŞ', sports: all,
    logo: 'espn.svg', color: '#bc253b', width: '61%',
    url: 'https://www.espn.com/watch/', guide: 'https://www.espn.com/watch/schedule/',
    keywords: 'NFL NBA',
  },
  {
    id: 'aspor', name: 'A Spor', country: 'Türkiyə', sports: club,
    logo: 'aspor.webp', color: '#267770',
    url: 'https://www.aspor.com.tr/video/canli-yayin', youtube: 'CxxA7eCcxUk',
    guide: 'https://www.aspor.com.tr/yayin-akisi',
  },
  {
    id: 'trt-star', name: 'TRT Spor Yıldız', country: 'Türkiyə', sports: ['basketball', 'volleyball', 'tennis'],
    logo: 'trt.svg', color: '#798a34', label: 'YILDIZ',
    url: 'https://www.trtspor.com.tr/canli-yayin-izle/trt-spor-yildiz',
    guide: 'https://www.trtspor.com.tr/yayin-akisi/trt-spor-yildiz',
  },
  {
    id: 's-sport', name: 'S Sport', country: 'Türkiyə', sports: ['football', 'basketball', 'mma', 'f1'],
    color: '#3371ec', url: 'https://www.ssportplus.com/canli-tv/s-sport-tv-canli-izle/',
    guide: 'https://www.ssportplus.com/yayin-akisi/', keywords: 'LaLiga',
  },
  {
    id: 's-sport-2', name: 'S Sport 2', country: 'Türkiyə', sports: ['football', 'basketball', 'tennis'],
    color: '#1f8acd', url: 'https://www.ssportplus.com/canli-tv/s-sport-2-canli-izle/',
    guide: 'https://www.ssportplus.com/yayin-akisi/',
  },
  {
    id: 'euro', name: 'Eurosport', country: 'Fransa', sports: ['tennis', 'basketball', 'volleyball'],
    logo: 'euro.svg', color: '#5152bf', url: 'https://www.eurosport.com/',
  },
  {
    id: 'nba', name: 'NBA TV', country: 'ABŞ', sports: ['basketball'],
    logo: 'nba.svg', color: '#2e53c8', url: 'https://www.nba.com/watch/nba-tv',
    guide: 'https://www.nba.com/schedule',
  },
  {
    id: 'dazn', name: 'DAZN', country: 'Böyük Britaniya', sports: ['football', 'mma', 'basketball', 'tennis'],
    logo: 'dazn.svg', color: '#857e24', url: 'https://www.dazn.com/', keywords: 'Boks',
  },
  {
    id: 'ufc', name: 'UFC Fight Pass', country: 'ABŞ', sports: ['mma'],
    logo: 'ufc.svg', color: '#bd3633', url: 'https://ufcfightpass.com/home',
    guide: 'https://www.ufc.com/events',
  },
  {
    id: 'formula', name: 'F1 TV', country: 'Böyük Britaniya', sports: ['f1'],
    color: '#e12718', url: 'https://f1tv.formula1.com/', guide: 'https://www.formula1.com/en/racing/' + new Date().getFullYear(),
  },
  {
    id: 'tennis', name: 'Tennis Channel', country: 'ABŞ', sports: ['tennis'],
    logo: 'tennis.svg', color: '#398763', url: 'https://www.tennischannel.com/live',
  },
  {
    id: 'fifa', name: 'FIFA+', country: 'İsveçrə', sports: ['football'],
    logo: 'fifa.svg', color: '#357dc3', label: '+', width: '47%', url: 'https://www.fifa.com/en/dazn',
  },
  {
    id: 'vbtv', name: 'VBTV', country: 'İsveçrə', sports: ['volleyball'],
    color: '#594def', url: 'https://tv.volleyballworld.com/', keywords: 'Volleyball World',
  },
  {
    id: 'fbtv', name: 'Fenerbahçe TV', country: 'Türkiyə', sports: club,
    logo: 'fbtv.webp', color: '#958e37', url: 'https://www.ssportplus.com/canli-tv/fenerbahce-tv-canli-izle/',
    keywords: 'FBTV',
  },
  {
    id: 'gs', name: 'Galatasaray TV', country: 'Türkiyə', sports: club,
    logo: 'gst.webp', color: '#9e3a20', url: 'https://www.youtube.com/@Galatasaray/streams', keywords: 'GSTV',
  },
  {
    id: 'match', name: 'Матч ТВ', country: 'Rusiya', sports: all,
    logo: 'match.svg', color: '#bb3021', url: 'https://matchtv.ru/video/channel/matchtv/977381',
    keywords: 'Match TV Matç TV',
  },
  {
    id: 'olympic', name: 'Olympic Channel', country: 'İsveçrə', sports: multisport,
    logo: 'olympic.webp', color: '#386c9a', url: 'https://www.olympics.com/en/live/',
    keywords: 'Olimpiya',
  },
  {
    id: 'nfl', name: 'NFL Network', country: 'ABŞ', sports: [],
    logo: 'nfl.svg', color: '#215daa', url: 'https://www.nfl.com/network/watch/how-to-watch',
    guide: 'https://www.nfl.com/schedules/', keywords: 'Amerika futbolu',
  },
  {
    id: 'htspor', name: 'HT Spor', country: 'Türkiyə', sports: multisport,
    color: '#ba3026', url: 'https://www.htspor.com/canli-yayin',
    more: 'https://www.youtube.com/channel/UCK3mI2lsk3LSo8PBUc8JTSw/streams',
  },
]
