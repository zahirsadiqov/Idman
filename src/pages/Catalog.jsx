import { useState } from 'react'
import { IconDeviceTv, IconPlayerPlayFilled } from '@tabler/icons-react'
import Filters from '../components/Common/Filters'
import Heading from '../components/Common/Heading'
import Empty from '../components/Common/Empty'
import ChannelGrid from '../components/Channels/ChannelGrid'
import VideoGrid from '../components/Videos/VideoGrid'
import { channels } from '../data/channels'
import { videos } from '../data/videos'
import { sportName } from '../data/sports'

const titles = { kanallar: 'Kanallar', videolar: 'Videolar', secilmisler: 'Seçilmişlər' }
const countries = [...new Set(channels.map(channel => channel.country))]

export default function Catalog({ page, sport, ...props }) {
  const bySport = page === 'idman'
  const favorites = page === 'secilmisler'
  const [filter, setFilter] = useState(bySport ? sport : '')
  const [country, setCountry] = useState('')
  const visible = item => !favorites || props.bookmarks.saved.includes(item.id)
  const channelList = page === 'videolar' ? [] : channels.filter(channel =>
    visible(channel) && (!filter || channel.sports.includes(filter)) && (!country || channel.country === country))
  const videoList = page === 'kanallar' ? [] : videos.filter(video => visible(video) && (!filter || video.sport === filter))

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">{titles[page] || sportName(sport)}</h1>
        {page === 'kanallar' && (
          <select value={country} onChange={event => setCountry(event.target.value)} aria-label="Ölkəyə görə seçim">
            <option value="">Bütün ölkələr</option>
            {countries.map(name => <option key={name}>{name}</option>)}
          </select>
        )}
      </div>
      {!favorites && !bySport && <Filters filter={filter} setFilter={setFilter} />}
      {channelList.length > 0 && (
        <section>
          {page !== 'kanallar' && <Heading icon={IconDeviceTv} href="#kanallar">Kanallar</Heading>}
          <ChannelGrid items={channelList} {...props} />
        </section>
      )}
      {videoList.length > 0 && (
        <section>
          {page !== 'videolar' && <Heading icon={IconPlayerPlayFilled} href="#videolar">Videolar</Heading>}
          <VideoGrid items={videoList} {...props} />
        </section>
      )}
      {!channelList.length && !videoList.length && (
        favorites ? <Empty>Yadda saxladığın kanal və videolar burada görünəcək.</Empty>
          : <div className="empty"><p>Bu seçimə uyğun nəticə yoxdur.</p>
            <button className="text-link" onClick={() => { setFilter(''); setCountry('') }}>Filtrləri təmizlə</button>
          </div>
      )}
    </div>
  )
}
