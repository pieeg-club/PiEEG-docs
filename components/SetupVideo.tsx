'use client'

/**
 * Setup video at the top of a device's "How to Start" page.
 * Shows the YouTube thumbnail; the YouTube player loads only after the reader presses play.
 * Usage in MDX: <SetupVideo id="Wv4HT_38CnI" title="PiEEG-8 quickstart" length="2:37" />
 */
import { useState } from 'react'

type Props = { id: string; title: string; length: string; note?: string }

export function SetupVideo({ id, title, length, note }: Props) {
  const [playing, setPlaying] = useState(false)
  return (
    <figure className="pieeg-video">
      <div className="pieeg-video-frame">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} aria-label={`Play video: ${title} (${length})`}>
            <img
              src={`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`}
              alt=""
              loading="lazy"
              decoding="async"
              onError={(e) => {
                const img = e.currentTarget
                if (!img.src.includes('hqdefault')) img.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`
                else img.style.display = 'none'
              }}
            />
            <span className="pieeg-video-play">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path d="M8 5v14l11-7z" fill="currentColor" />
              </svg>
              Watch the video, {length}
            </span>
          </button>
        )}
      </div>
      <figcaption>
        {note ?? 'Step-by-step quickstart guide.'}{' '}
        <a href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noopener noreferrer">
          Open on YouTube
        </a>
      </figcaption>
    </figure>
  )
}
