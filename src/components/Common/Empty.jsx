export default function Empty({ children, href = '#kanallar', link = 'Kanallara bax' }) {
  return <div className="empty"><p>{children}</p>{href && <a href={href}>{link}</a>}</div>
}
