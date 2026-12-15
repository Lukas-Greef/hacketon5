import type { Media } from '@/payload-types'

const palettes = [
  ['#d9480f', '#f6c453'],
  ['#1b4965', '#62b6cb'],
  ['#5f0f40', '#fb8b24'],
  ['#2d6a4f', '#b7e4c7'],
  ['#3d348b', '#f7b801'],
  ['#9d0208', '#ffba08'],
]

/** Toont de hoesafbeelding of, als die er niet is, een gegenereerde hoes. */
export function Cover({ name, artist, image }: { name: string; artist: string; image?: number | Media | null }) {
  if (image && typeof image === 'object' && image.url) {
    return <img className="cover" src={image.sizes?.thumbnail?.url || image.url} alt={image.alt} />
  }
  const hash = [...(name + artist)].reduce((sum, c) => sum + c.charCodeAt(0), 0)
  const [a, b] = palettes[hash % palettes.length]
  return (
    <div className="cover cover--generated" style={{ background: `linear-gradient(135deg, ${a}, ${b})` }} aria-hidden>
      <div className="cover__disc" />
      <div className="cover__text">
        <strong>{name}</strong>
        <span>{artist}</span>
      </div>
    </div>
  )
}
