import { useEffect, useState } from 'react'
import Header from './components/Header/Header'
import Brand from './components/Brand/Brand'
import Viewer from './components/Dialogs/Viewer'
import Library from './components/Dialogs/Library'
import './components/Dialogs/Dialogs.css'
import Home from './pages/Home'
import Catalog from './pages/Catalog'
import Games from './pages/Games'
import { useRoute } from './hooks/useRoute'
import { useStoredState } from './hooks/useStoredState'
import { sportName } from './data/sports'

export default function App() {
  const [page, sport] = useRoute()
  const [panel, setPanel] = useState(null)
  const [saved, setSaved] = useStoredState('sps:favorites', [])
  const [recent, setRecent] = useStoredState('sps:recent', [])
  const close = () => setPanel(null)

  useEffect(() => {
    function shortcuts(event) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setPanel('search')
      }
    }
    window.addEventListener('keydown', shortcuts)
    window.addEventListener('hashchange', close)
    return () => {
      window.removeEventListener('keydown', shortcuts)
      window.removeEventListener('hashchange', close)
    }
  }, [])

  function open(item) {
    setPanel(item)
    setRecent(list => [item.id, ...list.filter(id => id !== item.id)].slice(0, 15))
  }

  function toggle(id) {
    setSaved(list => list.includes(id) ? list.filter(entry => entry !== id) : [...list, id])
  }

  const bookmarks = { saved, toggle }
  const inCatalog = ['kanallar', 'videolar', 'secilmisler'].includes(page) || (page === 'idman' && sportName(sport))

  return (
    <>
      <Header page={page} showPanel={setPanel} count={saved.length} />
      <main className="wrap">
        {page === 'oyunlar' ? <Games /> : inCatalog ? (
          <Catalog key={page + sport} page={page} sport={sport} bookmarks={bookmarks} open={open} />
        ) : <Home bookmarks={bookmarks} open={open} />}
      </main>
      <footer>
        <div className="wrap">
          <Brand />
          <a href="#kanallar">Kanallar</a>
          <a href="#oyunlar">Oyunlar</a>
          <a href="#videolar">Videolar</a>
          <span>© {new Date().getFullYear()} SPS</span>
        </div>
      </footer>
      {panel && (typeof panel === 'string'
        ? <Library key={panel} panel={panel} recent={recent} clear={() => setRecent([])} close={close} open={open} />
        : <Viewer item={panel} bookmarks={bookmarks} close={close} />)}
    </>
  )
}
