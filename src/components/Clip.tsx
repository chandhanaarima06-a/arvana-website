import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'

/** A silent looping clip from /public/media. Plays only while on screen, and never by itself for visitors who prefer less motion. */
export default function Clip({ name, label, ratio = '4 / 3', onTime }: { name: string; label: string; ratio?: string; onTime?: (seconds: number) => void }) {
  const ref = useRef<HTMLVideoElement>(null)
  const stopped = useRef(false) // the visitor pressed pause, so scrolling back shouldn't restart it
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = ref.current!
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause()
      else if (!stopped.current) video.play().catch(() => {}) // blocked by battery saver: the poster and play button stay
    }, { threshold: 0.35 })
    io.observe(video)
    return () => io.disconnect()
  }, [])

  const toggle = () => {
    const video = ref.current!
    stopped.current = !video.paused
    if (video.paused) video.play().catch(() => {})
    else video.pause()
  }

  return (
    <div className="clip" style={{ aspectRatio: ratio }}>
      <video ref={ref} src={`/media/${name}.mp4`} poster={`/media/${name}.jpg`} aria-label={label} muted loop playsInline preload="none"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onTimeUpdate={e => onTime?.(e.currentTarget.currentTime)} />
      <button type="button" onClick={toggle} aria-label={`${playing ? 'Pause' : 'Play'} video: ${label}`}>{playing ? <Pause size={20} /> : <Play size={20} />}</button>
    </div>
  )
}
