import { IconBookmark, IconBookmarkFilled } from '@tabler/icons-react'

export default function BookmarkButton({ item, saved, toggle, className = '' }) {
  const active = saved.includes(item.id)
  const label = active ? 'Seçilmişlərdən sil' : 'Seçilmişlərə əlavə et'
  const Icon = active ? IconBookmarkFilled : IconBookmark
  return (
    <button className={'bookmark icon-button ' + className} title={label} aria-label={label + ' — ' + (item.name || item.title)}
      aria-pressed={active} onClick={() => toggle(item.id)}>
      <Icon size={22} stroke={1.8} />
    </button>
  )
}
