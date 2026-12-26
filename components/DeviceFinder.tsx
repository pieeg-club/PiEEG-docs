/**
 * "Which device do you have?" photo grid on the docs start page.
 * New device: add one line to the right group below.
 */
type Device = {
  name: string
  slug: string
  photo: string
  info: string
  /** Quick links. Default: Start, Wiring, Software. */
  links?: [label: string, page: string][]
}

const LINKS: [string, string][] = [
  ['Start', 'setup'],
  ['Wiring', 'connections'],
  ['Software', 'software'],
]

const GROUPS: { title: string; devices: Device[] }[] = [
  {
    title: 'For Raspberry Pi',
    devices: [
      { name: 'PiEEG-8', slug: 'pieeg-8', photo: '12/pieeg8_board_3d', info: '8 channels' },
      { name: 'PiEEG-16', slug: 'pieeg-16', photo: '12/pieeg16_board_3d', info: '16 channels' },
      { name: 'PiEEG-24', slug: 'pieeg-24', photo: '13/pieeg24_board_photo', info: '24 channels' },
    ],
  },
  {
    title: 'Wireless, Bluetooth',
    devices: [
      { name: 'IronBCI-8', slug: 'ironbci', photo: '12/ironbci8_board_3d', info: '8 channels' },
      { name: 'IronBCI-16', slug: 'ironbci-16', photo: '14/ironbci16_board_photo', info: '16 channels' },
      { name: 'Octopus 16', slug: 'Octopus_16', photo: '12/octopus16_board_3d', info: '16 channels, no cap needed' },
    ],
  },
  {
    title: 'For a computer or other boards',
    devices: [
      { name: 'IronBCI-32', slug: 'ironbci-32', photo: '12/ironbci32_board_3d', info: '32 channels, USB' },
      { name: 'ardEEG', slug: 'ardeeg', photo: '12/ardeeg_board', info: '8 channels, Arduino UNO R4' },
      { name: 'JNEEG', slug: 'jneeg', photo: '12/jneeg_board', info: '8 channels, Jetson Nano' },
      { name: 'MicroBCI', slug: 'microbci', photo: '12/microbci_board', info: '8 channels, STM32 NUCLEO' },
      { name: 'EasyEXG', slug: 'easy_exg', photo: '12/easyexg_board', info: '1 channel, any microcontroller' },
    ],
  },
  {
    title: 'VR and kits',
    devices: [
      { name: 'PiEEG XR', slug: 'PiEEG_XR', photo: '12/pieegxr_kit', info: 'EEG and EMG in a VR headset' },
      { name: 'Aura VR', slug: 'Aura_VR', photo: '12/aura_vr', info: '8 channels, bracelet', links: [['Start', 'Connection'], ['Software', 'Software']] },
      { name: 'OctoBio Kit', slug: 'OctoBio_Kit', photo: '12/octobio_kit_3d', info: 'Octopus 16 and Arduino kit', links: [['Start', 'setup'], ['Lessons', 'lessons']] },
    ],
  },
]

export function DeviceFinder() {
  return (
    <div className="pieeg-finder">
      {GROUPS.map((group) => (
        <section key={group.title} aria-label={group.title}>
          <p className="pieeg-finder-group">{group.title}</p>
          <ul>
            {group.devices.map((d) => {
              const base = `/hardware/devices/${d.slug}/`
              return (
                <li key={d.slug} className="pieeg-device">
                  <span className="pieeg-device-photo">
                    <img src={`/images/hardware/2026/${d.photo}.webp`} alt="" />
                  </span>
                  <a className="pieeg-device-name" href={base}>
                    {d.name}
                  </a>
                  <span className="pieeg-device-info">{d.info}</span>
                  <span className="pieeg-device-links">
                    {(d.links ?? LINKS).map(([label, page]) => (
                      <a key={page} href={`${base}${page}/`} aria-label={`${d.name}: ${label}`}>
                        {label}
                      </a>
                    ))}
                  </span>
                </li>
              )
            })}
          </ul>
        </section>
      ))}
    </div>
  )
}
