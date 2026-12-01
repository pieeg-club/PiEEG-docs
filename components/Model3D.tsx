/**
 * Interactive 3D board model, embedded from /public/models/<name>.html.
 * The model pages are self-contained (three.js inlined), the same files the
 * pieeg.com store uses, so they work offline and in the static export.
 *
 * Usage in MDX:  <Model3D src="/models/pieeg8.html" title="PiEEG-8 3D model" />
 */
type Props = {
  src: string
  title: string
  height?: number
  caption?: string
}

export function Model3D({ src, title, height = 520, caption }: Props) {
  return (
    <figure style={{ margin: '1.5rem 0' }}>
      <div
        style={{
          position: 'relative',
          width: '100%',
          height,
          borderRadius: 14,
          overflow: 'hidden',
          border: '1px solid rgba(127,127,127,0.25)',
          background: '#ffffff',
        }}
      >
        <iframe
          src={src}
          title={title}
          loading="lazy"
          allow="fullscreen"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
        />
      </div>
      <figcaption style={{ fontSize: '0.85rem', opacity: 0.75, marginTop: '0.5rem' }}>
        {caption ?? 'Drag to rotate · scroll to zoom · use the buttons for top, side and other views'}
        {' · '}
        <a href={src} target="_blank" rel="noopener noreferrer">
          Open full screen ↗
        </a>
      </figcaption>
    </figure>
  )
}
