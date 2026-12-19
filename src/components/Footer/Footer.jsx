import Brand from '../Brand/Brand'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <Brand />
        <a href="#kanallar">Kanallar</a>
        <a href="#oyunlar">Oyunlar</a>
        <a href="#videolar">Videolar</a>
        <p className="footer-credit">
          <span>© {new Date().getFullYear()} SPS</span>
          <span>Layihə sahibi — <a href="https://github.com/zahirsadiqov" target="_blank" rel="noopener noreferrer">Zahir Sadiqov</a></span>
        </p>
      </div>
    </footer>
  )
}
