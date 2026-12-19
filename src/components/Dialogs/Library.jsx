import { useState } from 'react'
import { IconChevronRight, IconSearch } from '@tabler/icons-react'
import { channels } from '../../data/channels'
import { videos } from '../../data/videos'
import { matches } from '../../utils/search'
import { ChannelLogo } from '../Channels/ChannelGrid'
import Dialog from '../Common/Dialog'
import Empty from '../Common/Empty'

const items = [...channels, ...videos]

export default function Library({ panel, open, close, recent, clear }) {
  const search = panel === 'search'
  const [query, setQuery] = useState('')
  const results = search ? items.filter(item => matches(item, query))
    : recent.map(id => items.find(entry => entry.id === id)).filter(Boolean)
  return (
    <Dialog title={search ? 'Axtarış' : 'Profilim'} close={close}>
      {search ? (
        <label className="search-field">
          <IconSearch size={21} />
          <input type="search" placeholder="Kanal, komanda və ya idman növü" aria-label="Axtarış"
            autoFocus value={query} onChange={event => setQuery(event.target.value)}
            onKeyDown={event => { if (event.key === 'Enter' && results.length) open(results[0]) }} />
        </label>
      ) : (
        <>
          <a href="#secilmisler" className="profile-link" onClick={close}>
            <span className="avatar" /> Seçilmişlərim <IconChevronRight size={18} />
          </a>
          <div className="history-heading">
            <h3>Son baxılanlar</h3>
            {recent.length > 0 && <button className="text-link" onClick={clear}>Təmizlə</button>}
          </div>
        </>
      )}
      <div className="results">
        {results.map(item => (
          <button key={item.id} className="result" onClick={() => open(item)}>
            <span className="result-picture">
              {item.name ? <ChannelLogo channel={item} />
                : <img src={'/images/videos/' + item.id + '.webp'} alt="" />}
            </span>
            <span>{item.name || item.title}<small>{item.country || item.competition}</small></span>
            <IconChevronRight size={18} />
          </button>
        ))}
        {!results.length && <Empty href="">{search ? 'Heç nə tapılmadı.' : 'Baxış tarixçən boşdur.'}</Empty>}
      </div>
    </Dialog>
  )
}
