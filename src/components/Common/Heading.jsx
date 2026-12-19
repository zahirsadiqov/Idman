import { IconArrowRight } from '@tabler/icons-react'

export default function Heading({ icon: Icon, children, href, link = 'Hamısına bax' }) {
  return (
    <div className="section-heading">
      <h2>{Icon && <Icon size={26} stroke={2} aria-hidden />}{children}</h2>
      {href && <a href={href}>{link} <IconArrowRight size={18} aria-hidden /></a>}
    </div>
  )
}
