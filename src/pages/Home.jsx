import { IconDeviceTv, IconPlayerPlayFilled } from '@tabler/icons-react'
import Featured from '../components/Featured/Featured'
import ChannelGrid from '../components/Channels/ChannelGrid'
import VideoGrid from '../components/Videos/VideoGrid'
import Sports from '../components/Sports/Sports'
import Heading from '../components/Common/Heading'
import { channels } from '../data/channels'
import { videos } from '../data/videos'

export default function Home(props) {
  return (
    <div className="home page">
      <Featured {...props} />
      <section>
        <Heading icon={IconDeviceTv} href="#kanallar">Populyar kanallar</Heading>
        <ChannelGrid items={channels.slice(0, 6)} compact {...props} />
      </section>
      <Sports />
      <section>
        <Heading icon={IconPlayerPlayFilled} href="#videolar">Seçilmiş videolar</Heading>
        <VideoGrid items={videos.slice(0, 4)} {...props} />
      </section>
    </div>
  )
}
