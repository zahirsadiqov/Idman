import { IconBrandYoutubeFilled, IconExternalLink, IconPlayerPlayFilled } from '@tabler/icons-react'
import { ChannelLogo } from '../Channels/ChannelGrid'
import BookmarkButton from '../Common/BookmarkButton'
import Dialog from '../Common/Dialog'

export default function Viewer({ item, close, bookmarks }) {
  const isChannel = Boolean(item.name)
  const title = item.name || item.title
  const youtube = isChannel ? item.youtube : item.id
  const src = youtube && !item.watch ? 'https://www.youtube-nocookie.com/embed/' + youtube + '?rel=0' : null
  const url = item.url || 'https://www.youtube.com/watch?v=' + youtube
  return (
    <Dialog title={title} close={close} className={src ? 'viewer large' : 'viewer'}>
      {src ? (
        <iframe className="player" src={src} title={title} referrerPolicy="strict-origin-when-cross-origin"
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen />
      ) : item.watch ? (
        <a className="watch-poster" href={item.watch} target="_blank" rel="noreferrer">
          <img src={item.hero ? '/images/' + item.hero.image + '.webp' : '/images/videos/' + item.id + '.webp'} alt="" />
          <span className="primary"><IconPlayerPlayFilled size={19} /> İcmalı izlə <IconExternalLink size={17} /></span>
        </a>
      ) : (
        <div style={{ '--tint': item.color }} className="channel-banner"><ChannelLogo channel={item} /></div>
      )}
      <div className="viewer-info">
        <div>
          <h3>{isChannel ? item.country : item.competition + ' · ' + item.date}</h3>
          <p className="muted">{isChannel ? 'Yayım üçün abunə və ya region məhdudiyyəti ola bilər.' : 'Mənbə · ' + item.source}</p>
        </div>
        <BookmarkButton item={item} {...bookmarks} />
      </div>
      <div className="viewer-links">
        <a href={url} className={src || item.watch ? 'secondary' : 'primary'} target="_blank" rel="noreferrer">
          {isChannel ? 'Rəsmi saytda aç' : 'YouTube-da izlə'} <IconExternalLink size={18} />
        </a>
        {item.guide && <a className="secondary" href={item.guide} target="_blank" rel="noreferrer">
          TV proqramı <IconExternalLink size={17} />
        </a>}
        {item.more && <a href={item.more} className="secondary" target="_blank" rel="noreferrer">
          <IconBrandYoutubeFilled size={18} /> Yayımlar
        </a>}
      </div>
    </Dialog>
  )
}
