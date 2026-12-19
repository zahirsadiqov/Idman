import { IconArrowUpRight, IconLayoutGrid } from '@tabler/icons-react'
import { sports } from '../../data/sports'
import Heading from '../Common/Heading'
import './Sports.css'

export default function Sports() {
  return (
    <section>
      <Heading icon={IconLayoutGrid}>İdman növləri</Heading>
      <div className="sport-grid">
        {sports.map(({ id, name }, index) => (
          <a href={'#idman/' + id} key={id} className={'sport-card sport-' + id}>
            <span className="sport-art" style={{ backgroundPosition: (index % 3 * 50) + '% ' + (index < 3 ? 0 : 100) + '%' }} />
            <strong>{name}</strong><IconArrowUpRight size={20} />
          </a>
        ))}
      </div>
    </section>
  )
}
