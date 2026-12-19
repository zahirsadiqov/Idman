import { IconPlayerPlayFilled } from '@tabler/icons-react'
import BookmarkButton from '../Common/BookmarkButton'
import './ChannelGrid.css'

export function ChannelLogo({ channel }) {
  return (
    <span className={'channel-logo logo-' + channel.id} style={{ width: channel.width }}>
      {channel.logo ? <img alt="" src={'/channels/' + channel.logo} /> : <b>{channel.name}</b>}
      {channel.label && <strong>{channel.label}</strong>}
    </span>
  )
}

export default function ChannelGrid({ items, open, bookmarks, compact = false }) {
  return (
    <div className={'channel-grid' + (compact ? ' compact' : '')}>
      {items.map(channel => (
        <article key={channel.id} style={{ '--tint': channel.color }}>
          <button className="channel-card" onClick={() => open(channel)} aria-label={channel.name}>
            <ChannelLogo channel={channel} />
            <span className="channel-hover"><IconPlayerPlayFilled size={21} /></span>
          </button>
          {!compact && (
            <div className="card-caption">
              <div><h3>{channel.name}</h3><p>{channel.country}</p></div>
              <BookmarkButton item={channel} {...bookmarks} />
            </div>
          )}
        </article>
      ))}
    </div>
  )
}
