import { IconPlayerPlayFilled } from '@tabler/icons-react'
import BookmarkButton from '../Common/BookmarkButton'
import './VideoGrid.css'

export default function VideoGrid({ items, open, bookmarks }) {
  return (
    <div className="video-grid">
      {items.map(video => (
        <article key={video.id}>
          <button className="thumbnail" aria-label={video.title} onClick={() => open(video)}>
            <img loading="lazy" src={'/images/videos/' + video.id + '.webp'} alt="" />
            <span><IconPlayerPlayFilled size={19} /></span>
          </button>
          <div className="card-caption">
            <div><h3>{video.title}</h3><p>{video.competition}</p></div>
            <BookmarkButton item={video} {...bookmarks} />
          </div>
        </article>
      ))}
    </div>
  )
}
