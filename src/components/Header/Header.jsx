import { useEffect, useRef, useState } from 'react'
import { IconBookmark, IconBookmarkFilled, IconChevronDown, IconMenu2, IconSearch, IconX } from '@tabler/icons-react'
import Brand from '../Brand/Brand'
import { sports } from '../../data/sports'
import './Header.css'

const navigation = [
  ['ana', 'Ana səhifə'], ['kanallar', 'Kanallar'], ['oyunlar', 'Oyunlar'],
  ['idman', 'İdman növləri'], ['videolar', 'Videolar'],
]

export default function Header({ page, showPanel, count }) {
  const [expanded, setExpanded] = useState(false)
  const [categories, setCategories] = useState(false)
  const header = useRef(null)
  const Bookmark = page === 'secilmisler' ? IconBookmarkFilled : IconBookmark

  function collapse() {
    setCategories(false)
    setExpanded(false)
  }

  useEffect(() => {
    const outside = event => { if (!header.current.contains(event.target)) collapse() }
    const onKey = event => { if (event.key === 'Escape') collapse() }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  return (
    <header className="topbar" ref={header} onClick={event => { if (event.target.closest('a')) collapse() }}>
      <div className="wrap header-inner">
        <Brand />
        <nav aria-label="Əsas menyu" className={expanded ? 'open' : ''} id="navigation">
          {navigation.map(([id, name]) => id === 'idman' ? (
            <div key={id} className="sports-menu">
              <button className={page === id ? 'active' : ''} aria-expanded={categories}
                onClick={() => setCategories(value => !value)}>
                {name}<IconChevronDown size={15} stroke={2.2} />
              </button>
              {categories && (
                <div className="sports-links">
                  {sports.map(sport => <a key={sport.id} href={'#idman/' + sport.id}>{sport.name}</a>)}
                </div>
              )}
            </div>
          ) : <a key={id} href={'#' + id} aria-current={page === id ? 'page' : undefined}>{name}</a>)}
        </nav>
        <div className="header-tools">
          <button className="icon-button" aria-label="Axtar" title="Axtar (Ctrl + K)"
            onClick={() => { collapse(); showPanel('search') }}><IconSearch /></button>
          <a className="icon-button top-bookmark" href="#secilmisler" title="Seçilmişlər" aria-label="Seçilmişlər">
            <Bookmark />{count > 0 && <i />}
          </a>
          <span className="divider" />
          <button className="profile" aria-label="Profil və baxış tarixçəsi" onClick={() => { collapse(); showPanel('profile') }}>
            <span className="avatar" /><IconChevronDown size={16} />
          </button>
          <button className="icon-button menu-trigger" aria-controls="navigation" aria-expanded={expanded}
            aria-label="Menyu" onClick={() => setExpanded(!expanded)}>{expanded ? <IconX /> : <IconMenu2 />}</button>
        </div>
      </div>
    </header>
  )
}
