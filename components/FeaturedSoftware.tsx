/**
 * "Featured software" box for the Software page of a device: the PiEEG desktop app.
 *
 * Usage in MDX:  <FeaturedSoftware board="pieeg-16" />
 *
 * New Windows version: change the version and url of the board below.
 * Pictures: /public/images/software/<board>-live-data.webp (real screenshots, simulated signal).
 */
type Item = {
  name: string
  channels: number
  steps: string[]
  /** Windows installer. Boards without it run the Linux app on a Raspberry Pi. */
  windows?: { version: string; size: string; url: string }
}

const releases = (repo: string, version: string) =>
  `https://github.com/pieeg-club/${repo}/releases/download/v${version}/PiEEG-Setup-${version}.exe`

const onPi = (name: string, channels: number): Item => ({
  name,
  channels,
  steps: ['Open PiEEG from the Raspberry Pi menu', `Choose ${name}`, 'Press Start'],
})

const BOARDS: Record<string, Item> = {
  'pieeg-8': onPi('PiEEG-8', 8),
  'pieeg-16': onPi('PiEEG-16', 16),
  'pieeg-24': onPi('PiEEG-24', 24),
  'ironbci-32': {
    name: 'IronBCI-32',
    channels: 32,
    steps: ['Plug in the board and open PiEEG', 'Choose IronBCI-32', 'Pick the USB port and press Connect'],
    windows: { version: '0.52.1', size: '202 MB', url: releases('ironbci-32', '0.52.1') },
  },
  'octopus-16': {
    name: 'Octopus 16',
    channels: 16,
    steps: ['Switch on the board and open PiEEG', 'Choose Octopus 16', 'Search, pick your board and press Connect'],
    windows: { version: '0.52.3', size: '201 MB', url: releases('Octopus_16', '0.52.3') },
  },
}

export function FeaturedSoftware({ board }: { board: string }) {
  const item = BOARDS[board]
  if (!item) throw new Error(`FeaturedSoftware: unknown board "${board}"`)
  const { name, channels, steps, windows } = item
  const system = windows ? 'Windows' : 'Linux'
  const picture = `/images/software/${board}-live-data.webp`
  return (
    <aside className="pieeg-featured" aria-label={`Featured software for ${name}`}>
      <a className="pieeg-featured-picture" href={picture} target="_blank" rel="noopener noreferrer">
        <img src={picture} width={1920} height={1200} alt={`PiEEG app with ${channels} live ${name} channels (simulated signal). Opens the full picture.`} />
      </a>
      <div className="pieeg-featured-text">
        <p className="pieeg-featured-label">Featured software</p>
        <p className="pieeg-featured-title">PiEEG for {system}</p>
        <p>
          See and record all {channels} channels in one window. No browser and no coding.
          {windows ? '' : ' Runs on the Raspberry Pi.'}
        </p>
        <ol>
          {steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <div className="pieeg-featured-actions">
          {windows && (
            <a className="pieeg-featured-button" href={windows.url}>
              Download for Windows
            </a>
          )}
          <a className={windows ? 'pieeg-featured-link' : 'pieeg-featured-button'} href={windows ? '#windows-app' : '#linux-app'}>
            {windows ? 'How to install' : 'Install on the Raspberry Pi'}
          </a>
        </div>
        {windows && (
          <p className="pieeg-featured-note">
            Version {windows.version} · {windows.size} · 64-bit Windows 10 or 11
          </p>
        )}
      </div>
    </aside>
  )
}
