import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { createPortal } from 'react-dom'

const celebrationDays = [
  { day: '11', weekday: 'Sunday', title: '', color: '#f8e9db', events: [
    { time: '1:00 PM', dateTime: '2027-04-11T13:00', name: 'Little Bangles, Big Blessings', ritual: 'Bangle Ceremony' },
    { time: '4:00 PM', dateTime: '2027-04-11T16:00', name: '', ritual: 'Kirtan' },
  ] },
  { day: '17', weekday: 'Saturday', title: 'An Evening of Music & Masti', color: '#f4e3e1', events: [
    { time: '7:00 PM', dateTime: '2027-04-17T19:00', name: '', ritual: 'Sangeet' },
  ] },
  { day: '18', weekday: 'Sunday', title: 'A Day Dipped in Love & Colours', color: '#f4e5dc', events: [
    { time: '9:00 AM', dateTime: '2027-04-18T09:00', name: 'Hues of Sunshine', ritual: 'Haldi' },
    { time: '12:00 PM', dateTime: '2027-04-18T12:00', name: 'Ishq Da Rang', ritual: 'Mehendi' },
    { time: '8:00 PM', dateTime: '2027-04-18T20:00', name: 'Dhol Te Desi Boliyan', ritual: 'Dholki Night' },
  ] },
  { day: '19', weekday: 'Monday', title: 'Forever Starts Here', color: '#eee0e5', events: [
    { time: '9:00 AM', dateTime: '2027-04-19T09:00', name: 'A Morning for the Bride', ritual: 'Chooda Ceremony' },
    { time: '7:00 PM', dateTime: '2027-04-19T19:00', name: 'Circle of Promises', ritual: 'Wedding Ceremony' },
  ] },
]

const label = 'font-sans text-[12px] font-semibold uppercase tracking-[.23em]'
const button = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-sm px-6 text-sm font-semibold transition-colors'
const venue = 'Marivila Rajendra, Ambala Cantt'
const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue)}`
const weddingHashtag = '#AshiKiChahPuriHui'

function Icon({ name, size = 18 }: { name: 'arrow' | 'calendar' | 'down' | 'check' | 'link'; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {name === 'arrow' && <path d="M4 12h15m-6-6 6 6-6 6" />}
    {name === 'down' && <path d="M12 4v15m-6-6 6 6 6-6" />}
    {name === 'calendar' && <><rect x="4" y="6" width="16" height="15" rx="2" /><path d="M8 3v6m8-6v6M4 11h16m-10 5 1.5 1.5L15 14" /></>}
    {name === 'check' && <path d="m5 12 4 4L19 6" />}
    {name === 'link' && <><path d="m10 13 4-4m-5 7-2 2a3.5 3.5 0 0 1-5-5l4-4a3.5 3.5 0 0 1 5 0m4-1 2-2a3.5 3.5 0 0 1 5 5l-4 4a3.5 3.5 0 0 1-5 0" /></>}
  </svg>
}

function Flower({ size = 24 }: { size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 32 32" fill="none">
    <path d="M16 3c3 3 4 6 2 10 4-2 7-1 11 3-4 4-7 5-11 3 2 4 1 7-2 10-4-3-5-6-3-10-4 2-7 1-10-3 3-4 6-5 10-3-2-4-1-7 3-10Z" stroke="currentColor" />
    <circle cx="16" cy="16" r="2" fill="currentColor" />
  </svg>
}

function InvitationArt() {
  const arch = 'M53 501V239C53 133 115 102 171 78C211 61 244 35 260 12C276 35 309 61 349 78C405 102 467 133 467 239V501Z'
  const dots = [[142,275],[202,227],[310,194],[369,254],[327,314],[181,331],[265,345],[115,330],[407,323],[114,206],[390,198],[160,371],[363,376],[248,383],[222,293],[296,270],[191,151],[327,151],[257,87],[76,384],[444,384]]
  return <svg viewBox="0 0 520 530" role="img" aria-label="Illustrated wedding arch with two birds, flowering vines, and a golden moon" className="block w-full max-w-[510px] drop-shadow-[0_16px_24px_#25423819]">
    <defs>
      <linearGradient id="arch-wash" x2="0.9" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#441023"/><stop offset="1" stopColor="#771e3e"/></linearGradient>
      <pattern id="block-print" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M14 7q0 7 7 7-7 0-7 7 0-7-7-7 7 0 7-7Z" fill="none" stroke="#d9c291" strokeOpacity=".18" strokeWidth=".65"/><circle cx="0" cy="0" r="1" fill="#d9c291" fillOpacity=".32"/></pattern>
      <g id="leaf"><path d="M0 0Q9-16 25-11Q19 2 0 0Z" fill="currentColor"/><path d="M1 0 21-9" stroke="#e4d3a1" strokeOpacity=".55" strokeWidth=".7"/></g>
      <g id="bloom">
        {[0,45,90,135,180,225,270,315].map(angle => <ellipse key={angle} rx="4.3" ry="8.3" cy="-8" transform={`rotate(${angle})`} fill="currentColor" stroke="#f2d49e" strokeWidth=".7"/>)}
        <circle r="5" fill="#e9c47f"/><circle r="2.3" fill="#814d3b"/>
      </g>
      <g id="bud"><path d="M0 3Q-9-1-9-9q5 1 8 5-2-6 1-12 4 6 2 12 3-4 8-5Q9-1 0 3Z" fill="currentColor" stroke="#f0d19a" strokeWidth=".65"/></g>
      <g id="vine">
        <path d="M251 472C186 448 103 443 92 377c-9-55 25-83 19-132-4-32-23-52-10-83m32 277c-24-39-1-79 18-107 19-29 20-49 12-69m-62 128c-34-15-40-49-29-76m102 139c5-27 31-45 54-52M108 239c16-27 5-54 24-75" fill="none" stroke="#c3ac76" strokeWidth="1.35"/>
        {[[104,186,-116],[104,216,193],[112,251,-67],[106,281,189],[99,309,-56],[92,333,188],[91,365,-57],[104,399,156],[124,428,-46],[151,445,159],[182,454,-60],[210,462,154],[133,402,-30],[136,367,194],[150,337,-46],[161,310,191],[165,289,-37],[74,355,215],[74,330,-74],[184,432,-103],[202,414,-45],[121,202,-15]].map(([x,y,r], i) => <use key={i} href="#leaf" color={i%3===0 ? '#c68684' : i%3===1 ? '#ab5a70' : '#a17e61'} transform={`translate(${x} ${y}) rotate(${r}) scale(${i%4===0 ? .8 : 1})`}/>)}
        {[[102,160,.76,'#dbad6a'],[133,163,.72,'#da9177'],[111,258,.95,'#d9937e'],[72,310,.62,'#dc9d83'],[95,346,.86,'#e3be79'],[161,265,.78,'#e0ad79'],[146,348,.72,'#d8957d'],[120,419,1.11,'#d38871'],[179,448,.9,'#dfb773'],[225,401,.58,'#e2ad79']].map(([x,y,s,c], i) => <use key={i} href={i%4===0 ? '#bud' : '#bloom'} color={String(c)} transform={`translate(${x} ${y}) scale(${s})`}/>)}
      </g>
      <g id="bird">
        <path d="M198 302c-18 18-27 24-48 20 10-6 20-14 27-23-12 6-23 8-33 4 15-7 30-17 40-27Z" fill="#b67759" stroke="#e2b780" strokeWidth="1"/>
        <path d="M177 287c11-20 34-8 38-30 3-13 13-18 22-11 4 4 4 10 1 14l-2 11c-2 27-25 43-47 34-7-3-11-10-12-18Z" fill="#e5bd79" stroke="#f6d99a" strokeWidth="1.1"/>
        <path d="M180 287c13-13 30-13 41-7-7 17-23 24-40 15Z" fill="#b86d58" stroke="#f0cb90" strokeWidth=".9"/>
        <path d="M184 291q15 1 32-9m-26 15q13-1 22-10m-14 12q8-2 13-8" stroke="#edbd87" strokeWidth=".8" fill="none"/>
        <path d="m237 251 12 5-10 3M222 247q-3-9-9-10m13 7q0-8-5-12M214 305l-2 11 7 2m-12-12-3 11 7 2" stroke="#e8c58c" fill="none" strokeWidth="1.3" strokeLinecap="round"/>
        <circle cx="233" cy="251" r="1.7" fill="#183a32"/>
      </g>
    </defs>
    <path d={arch} fill="url(#arch-wash)" stroke="#ad8958" strokeWidth="1.4"/>
    <path d={arch} fill="url(#block-print)"/>
    <path d={arch} transform="translate(13 11) scale(.95 .947)" fill="#58152e" stroke="#d0ac73" strokeWidth="1.4"/>
    <path d={arch} transform="translate(22 19) scale(.915 .913)" fill="url(#arch-wash)" stroke="#d0ac73" strokeWidth=".85"/>
    <path d={arch} transform="translate(28 25) scale(.892 .888)" fill="url(#block-print)" stroke="#b89161" strokeWidth=".8"/>
    <use href="#vine"/><use href="#vine" transform="translate(520 0) scale(-1 1)"/>
    <circle cx="260" cy="172" r="54" fill="none" stroke="#d4b980" strokeWidth=".8" strokeDasharray="1 5"/>
    <circle cx="260" cy="172" r="43" fill="none" stroke="#d4b980" strokeWidth=".65"/>
    <path d="M269 142a31 31 0 1 0 20 46 29 29 0 0 1-20-46Z" fill="#ebc787" stroke="#f4d8a0" strokeWidth="1"/>
    <path d="M280 151v16m-8-8h16m-5-5-6 10m-2-9 10 8" stroke="#ebc787" strokeWidth=".8"/>
    {dots.map(([x,y],i) => <path key={i} d={`M${x-3} ${y}h6m-3-3v6`} stroke="#e8cb92" strokeWidth={i%3===0 ? 1 : .65} opacity={i%3===0 ? .9 : .72}/>)}
    <path d="M153 326c37 4 76-26 107 4 31-30 70 0 107-4" fill="none" stroke="#c5a36e" strokeWidth="1.2"/>
    <use href="#bird"/><use href="#bird" transform="translate(520 0) scale(-1 1)"/>
    <path d="M260 454c-4-21-24-25-43-22 10 16 29 21 43 22 15-1 34-6 43-22-19-3-39 1-43 22Zm0 0c-17-13-17-30 0-47 17 17 17 34 0 47Z" fill="#bb7b63" stroke="#efca90" strokeWidth="1"/>
    <path d="M260 413v44m-32-21 25 15m39-15-25 15m-34 12q27 9 54 0" fill="none" stroke="#efca90" strokeWidth=".8"/>
    <path d="M54 508h412m-381 6h350" stroke="#a98553" strokeWidth="1"/>
  </svg>
}

function Embroidery({ className }: { className: string }) {
  return <svg viewBox="0 0 200 200" fill="none" aria-hidden="true" className={className}>
    <circle cx="100" cy="100" r="92" stroke="currentColor" strokeDasharray="1 4" />
    <circle cx="100" cy="100" r="82" stroke="currentColor" strokeWidth=".65" />
    {Array.from({ length: 16 }, (_, i) => <g key={i} transform={`rotate(${i * 22.5} 100 100)`} stroke="currentColor">
      <path d="M100 98C77 73 80 57 100 23c20 34 23 50 0 75Zm0-7c-10-17-10-32 0-51 10 19 10 34 0 51Zm0-64v53" strokeWidth=".75" />
      <path d="m100 8 2 4-2 4-2-4Z" fill="currentColor" strokeWidth=".5" />
    </g>)}
    <circle cx="100" cy="100" r="12" fill="currentColor" />
  </svg>
}

function FloralSpray({ id, className, embossed = false }: { id: string; className: string; embossed?: boolean }) {
  const flowers = [[56,58,1.06],[118,64,.64],[55,139,.73],[155,37,.58],[31,103,.44],[103,110,.48]]
  const leaves = [[25,70,-76,1],[44,85,118,1],[76,81,34,.94],[105,67,-48,1],[119,91,45,1],[134,59,12,1],[153,35,-42,.83],[179,33,-56,.8],[176,42,25,.9],[34,145,110,.92],[68,161,31,1],[49,184,94,1],[68,207,62,1],[86,94,-22,.75],[94,120,29,.8],[29,55,-95,.9],[104,42,-58,.9],[40,116,108,.8],[59,107,14,.85]]
  return <svg viewBox="0 0 220 230" className={className} aria-hidden="true">
    <defs>
      <radialGradient id={`${id}-petal`} cx=".45" cy=".2" r=".85"><stop stopColor={embossed ? '#faf5e8' : '#ffe2c0'} /><stop offset=".58" stopColor={embossed ? '#e8ddc9' : '#e89e88'} /><stop offset="1" stopColor={embossed ? '#bead92' : '#a9444a'} /></radialGradient>
      <linearGradient id={`${id}-leaf`} x2="1" y2="1"><stop stopColor={embossed ? '#f9efdd' : '#e6be79'} /><stop offset="1" stopColor={embossed ? '#c5b69c' : '#685437'} /></linearGradient>
      <g id={`${id}-leaf-shape`}><path d="M0 0C12-24 27-19 40-13 34 0 15 7 0 0Z" fill={`url(#${id}-leaf)`} /><path d="M0 0Q20-7 37-13M12-4l8-10m1 7 8 4" fill="none" stroke={embossed ? '#f8eddb' : '#f0cb94'} strokeWidth=".75" /></g>
      <g id={`${id}-flower`}>
        {[0,72,144,216,288].map(a => <path key={a} transform={`rotate(${a})`} d="M0 4C-20-4-29-22-17-29q8-7 17-2 12-4 18 4C25-13 15 1 0 4Z" fill={`url(#${id}-petal)`} stroke={embossed ? '#f7ecdb' : '#f3b79a'} strokeWidth=".7" />)}
        {[36,108,180,252,324].map(a => <path key={a} transform={`rotate(${a}) scale(.67)`} d="M0 1C-17-2-24-20-12-24q5-4 12-2 10-5 15 4C18-11 13-1 0 1Z" fill={`url(#${id}-petal)`} stroke={embossed ? '#f7ecdb' : '#eaa58f'} strokeWidth="1" />)}
        <circle r="4.6" fill={embossed ? '#c4ae8c' : '#9d573b'} /><circle r="2.3" fill={embossed ? '#fff2dc' : '#f7cb86'} />
      </g>
    </defs>
    <g fill="none" stroke={embossed ? '#baaa8f' : '#d2a468'} strokeWidth="1.4">
      <path d="M9 8C46 44 31 92 52 148q17 36 15 70M12 14q39 9 88 44t98-44M21 26q48 9 60 44t41 65M37 80q42 2 65 21" />
    </g>
    {leaves.map(([x,y,r,s], i) => <use key={i} href={`#${id}-leaf-shape`} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} />)}
    {flowers.map(([x,y,s],i) => <use key={i} href={`#${id}-flower`} transform={`translate(${x} ${y}) rotate(${i*37}) scale(${s})`} />)}
  </svg>
}

function Brocade({ className = '' }: { className?: string }) {
  return <div aria-hidden="true" className={`pointer-events-none h-3 border-y border-[#a26c3f] bg-[#702b34] bg-(image:--brocade) bg-[size:14px_14px] bg-center ${className}`} />
}

function WeddingCover() {
  const [opened, setOpened] = useState(false)
  const letter = useRef<HTMLHeadingElement>(null)

  function open() {
    setOpened(true)
    requestAnimationFrame(() => letter.current?.focus({ preventScroll: true }))
  }

  return (
    <section aria-label="Wedding invitation cover" className="relative isolate h-[100svh] min-h-[540px] overflow-hidden bg-[#efbea8] text-center sm:h-[min(980px,calc(100svh-32px))] sm:min-h-[700px]">
      <img src="/wedding-pavilion.webp" width="864" height="1536" alt="" className={`absolute inset-0 size-full object-cover ${opened ? 'motion-safe:animate-[pavilion-reveal_2.7s_cubic-bezier(.16,1,.3,1)_both]' : ''}`} />
      <div className="absolute inset-x-0 top-0 h-[46%] bg-gradient-to-b from-[#fff0df]/80 via-[#fff0df]/55 to-transparent" />
      {opened && <>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[11] hidden bg-[radial-gradient(ellipse_at_center,#fff1cc_0%,#ffdb8860_26%,transparent_70%)] opacity-0 motion-safe:block motion-safe:animate-[door-light_1.5s_.21s_ease-out_both]" />
        <div className="absolute inset-x-8 top-[7%] grid justify-items-center motion-safe:animate-[cover-letter_1.3s_.8s_cubic-bezier(.16,1,.3,1)_both]">
          <Flower size={29} />
          <p className={`${label} mt-2`}>The wedding invitation of</p>
          <h1 ref={letter} tabIndex={-1} className="mt-4 font-serif text-[clamp(38px,9vw,62px)] leading-[.85] font-semibold tracking-[-.045em] focus-visible:outline-2">Chahat Rehan <i className="my-2 block text-[.54em] text-bronze">&amp;</i> Ashish Rajput</h1>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[12] hidden motion-safe:block">
          {Array.from({ length: 26 }, (_, i) => <span key={i} className={`absolute -top-6 rounded-[75%_24%] opacity-0 motion-safe:animate-[petal-drift_3.2s_ease-in-out_both] ${['bg-[#cc7683]', 'bg-[#f7cc8a]', 'bg-[#a74460]'][i % 3]}`}
            style={{ left: `${(i * 37 + 7) % 101}%`, width: `${5 + i % 7}px`, height: `${8 + i % 9}px`, '--drift': `${i % 2 ? -46 : 46}px`, animationDelay: `${440 + (i * 67) % 1200}ms` } as CSSProperties} />)}
        </div>
      </>}
      {(['left', 'right'] as const).map(side => (
        <div key={side} aria-hidden="true" className={`pointer-events-none absolute inset-0 z-10 bg-[#d59987] transition-transform duration-[1250ms] ease-[cubic-bezier(.6,.06,.19,1)] ${side === 'left' ? `[clip-path:inset(0_50%_0_0)] ${opened ? '-translate-x-[52%]' : ''}` : `[clip-path:inset(0_0_0_50%)] ${opened ? 'translate-x-[52%]' : ''}`}`}>
          <img src="/wedding-gate.webp" width="864" height="1536" alt="" fetchPriority={side === 'left' ? 'high' : 'auto'} className="absolute inset-0 size-full object-cover" />
          <div className="absolute inset-2 border border-[#ffdfab]/80" />
          <span className="absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-[#643e2e]/80 shadow-[2px_0_3px_#3e2412]" />
        </div>
      ))}
      {!opened ? <>
        <p className={`${label} absolute inset-x-0 top-[5.5%] z-20 mx-auto w-fit max-w-[82%] rounded-3xl border border-[#b98a5b] bg-[#fff1dc] px-4 py-2.5 text-bronze shadow-lg`}>From the Rehan family</p>
        <div className="absolute inset-x-0 bottom-3 z-20 bg-gradient-to-t from-[#d7a096] via-[#d7a096]/95 to-transparent px-4 pt-9 pb-4 sm:pb-8">
          <div className="mb-2 flex items-center justify-center gap-2 text-[#714230]"><span className="h-px w-8 bg-current" /><Flower size={22} /><span className="h-px w-8 bg-current" /></div>
          <h1 className="font-serif text-[clamp(45px,11vw,67px)] leading-none font-semibold tracking-[-.05em]">Chahat <i className="text-[.7em]">&amp;</i> Ashish</h1>
          <p className={`${label} mt-2 mb-3 text-wine`}>The Wedding Invitation</p>
          <button type="button" onClick={open} className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full border border-[#9d6146] bg-[#fff2dc] px-6 font-serif text-xl font-bold text-wine shadow-[0_4px_12px_#55292341] transition-colors hover:bg-white">Tap to Open <Icon name="arrow" size={17} /></button>
        </div>
      </> : <a href="#family-invitation" className="absolute inset-x-0 bottom-8 z-20 mx-auto inline-flex min-h-12 w-fit items-center gap-2 rounded-full border border-[#a37149] bg-[#fff1db] px-5 text-sm font-semibold text-wine shadow-lg motion-safe:animate-[card-rise_.6s_1s_ease-out_both]">Scroll to the invitation <Icon name="down" size={17} /></a>}
      <Brocade className="absolute inset-x-0 bottom-0 z-30" />
    </section>
  )
}

const portraits: { name: string; role: string; initial: string; src?: string }[] = [
  { name: 'Chahat Rehan', role: 'The Bride', initial: 'C', src: '/chahat-rehan.webp' },
  { name: 'Ashish Rajput', role: 'The Groom', initial: 'A', src: '/ashish-rajput.webp' },
]

function Portrait({ person }: { person: (typeof portraits)[number] }) {
  const [failed, setFailed] = useState(false)
  return <figure className="min-w-0">
    <div className="relative mx-auto grid aspect-[3/4] w-full max-w-[170px] place-items-center overflow-hidden rounded-t-full border-[3px] border-[#fff8eb] bg-[radial-gradient(ellipse_at_top,#f5d8bd,#dca893)] shadow-[0_0_0_1px_#aa7751,0_8px_16px_#6a38202b]">
      <Embroidery className="absolute inset-x-0 top-[21%] w-full text-[#744231]/40" />
      <span aria-hidden="true" className="relative font-serif text-[clamp(49px,13vw,74px)] text-[#733e35] italic">{person.initial}</span>
      {person.src && !failed && <img src={person.src} alt={person.name} loading="lazy" onError={() => setFailed(true)} className="absolute inset-0 size-full object-cover" />}
    </div>
    <figcaption className="mt-4"><p className={`${label} text-bronze`}>{person.role}</p><p className="mt-1 font-serif text-[clamp(23px,5.7vw,32px)] leading-none font-semibold">{person.name}</p></figcaption>
  </figure>
}

function Countdown() {
  const weddingDay = Date.parse('2027-04-19T00:00:00+05:30')
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const interval = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(interval)
  }, [])
  const seconds = Math.max(0, Math.floor((weddingDay - now) / 1000))
  const units = [['Days', Math.floor(seconds / 86400)], ['Hours', Math.floor(seconds / 3600) % 24], ['Minutes', Math.floor(seconds / 60) % 60], ['Seconds', seconds % 60]] as const
  if (now >= weddingDay) return null
  return <div className="mx-auto mt-7 max-w-[360px] text-center">
    <p className="mb-3 font-serif text-xl font-semibold italic">Until our wedding day</p>
    <dl className="grid grid-cols-4 gap-1.5" aria-label="Countdown to 19 April 2027 in Indian Standard Time">
      {units.map(([unit, value]) => <div key={unit} className="flex min-w-0 flex-col-reverse items-center gap-1">
        <dt className="text-xs font-semibold text-bronze">{unit}</dt>
        <dd className="grid min-h-12 w-full place-items-center rounded-sm border border-[#c69a73] bg-[#fff8ea] px-1 font-serif text-[28px] leading-none font-semibold tabular-nums">{String(value).padStart(2, '0')}</dd>
      </div>)}
    </dl>
  </div>
}

const foilWidth = 560
const foilHeight = 146
const brush = 38

function RevealPetals({ origin }: { origin: { x: number; y: number } }) {
  return createPortal(<div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 hidden overflow-hidden motion-safe:block">
    <span className="absolute size-[min(105vw,700px)] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#f7bb65] opacity-0 motion-safe:animate-[reveal-ring_1.2s_ease-out_both]" style={{ left: origin.x, top: origin.y }} />
    {Array.from({ length: 42 }, (_, i) => {
      const angle = i * 2.399963
      const distance = 0.4 + (i * 19 % 47) / 52
      return <span key={i} className={`absolute opacity-0 shadow-[0_0_7px_#f3b86b88] motion-safe:animate-[reveal-petal_1.75s_cubic-bezier(.13,.65,.26,1)_both] ${i % 3 ? 'rounded-[80%_18%_72%_24%]' : 'rounded-[1px]'} ${['bg-[#be526d]', 'bg-[#ca832c]', 'bg-[#ec9e8e]', 'bg-[#f5c46f]'][i % 4]}`}
        style={{ left: origin.x, top: origin.y, width: `${6 + i % 7}px`, height: `${9 + i % 8}px`, '--burst-x': `${Math.cos(angle) * distance * 62}vmin`, '--burst-y': `${Math.sin(angle) * distance * 74}vmin`, '--burst-turn': `${i % 2 ? 335 : -290}deg`, animationDelay: `${(i % 7) * 34}ms` } as CSSProperties}>
      </span>
    })}
  </div>, document.body)
}

function ScratchCard() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const gesture = useRef<{ id: number; x: number; y: number } | null>(null)
  const marks = useRef(new Set<number>())
  const revealedTitle = useRef<HTMLParagraphElement>(null)
  const [progress, setProgress] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [burstOrigin, setBurstOrigin] = useState<{ x: number; y: number } | null>(null)

  useEffect(() => {
    if (!burstOrigin) return
    const timer = window.setTimeout(() => setBurstOrigin(null), 2200)
    return () => window.clearTimeout(timer)
  }, [burstOrigin])

  useEffect(() => {
    const ctx = canvas.current?.getContext('2d')
    if (!ctx) return
    const foil = ctx.createLinearGradient(0, foilHeight, foilWidth, 0)
    ;['#b3864f', '#e1b87c', '#f9dfa5', '#d0a163', '#f8dca0', '#b98a52'].forEach((color, i, stops) => foil.addColorStop(i / (stops.length - 1), color))
    ctx.fillStyle = foil
    ctx.fillRect(0, 0, foilWidth, foilHeight)
    for (let y = 1; y < foilHeight; y += 3) {
      ctx.fillStyle = y % 2 ? '#fff2b630' : '#5b331d1c'
      ctx.fillRect(0, y, foilWidth, 1)
    }
    ctx.strokeStyle = '#603e3270'
    ctx.strokeRect(6.5, 6.5, foilWidth - 13, foilHeight - 13)
    ctx.fillStyle = '#3a1924'
    ctx.textAlign = 'center'
    ctx.font = 'bold 30px Georgia'
    ctx.fillText('✧  SCRATCH HERE  ✧', foilWidth / 2, 81)
  }, [])

  function reveal(focusTitle = false) {
    if (revealed) return
    const foil = canvas.current?.getBoundingClientRect()
    if (foil && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setBurstOrigin({ x: foil.left + foil.width / 2, y: foil.top + foil.height / 2 })
    }
    gesture.current = null
    setProgress(100)
    setRevealed(true)
    if (focusTitle) requestAnimationFrame(() => revealedTitle.current?.focus())
  }

  function scratch(event: PointerEvent<HTMLCanvasElement>) {
    if (revealed) return
    const ctx = event.currentTarget.getContext('2d')
    if (!ctx) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width * foilWidth
    const y = (event.clientY - rect.top) / rect.height * foilHeight
    const from = gesture.current ?? { x, y }
    const segments = Math.max(1, Math.ceil(Math.hypot(x - from.x, y - from.y) / 14))
    ctx.globalCompositeOperation = 'destination-out'
    ctx.fillStyle = '#000'
    for (let i = 0; i <= segments; i++) {
      const px = from.x + (x - from.x) * i / segments
      const py = from.y + (y - from.y) * i / segments
      ctx.beginPath()
      ctx.arc(px, py, brush, 0, Math.PI * 2)
      ctx.fill()
      for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 28; col++) {
          if (Math.hypot((col + .5) * 20 - px, (row + .5) * foilHeight / 8 - py) < brush) marks.current.add(row * 28 + col)
        }
      }
    }
    gesture.current = { id: event.pointerId, x, y }
    const percent = Math.min(100, Math.round(marks.current.size / 108 * 100))
    setProgress(percent)
    if (percent === 100) reveal()
  }

  return <div className="relative mx-auto w-full max-w-[384px]">
    <div className="relative rounded-md border border-[#be925f] bg-[#fcf0d9] px-2 pt-2 pb-1 text-center shadow-[0_8px_18px_#69402122]">
      <div className="relative isolate flex min-h-[130px] items-center justify-center overflow-hidden rounded-sm border border-[#9e774f] bg-[radial-gradient(ellipse_at_center,#fff9e9,#f4dfbb)] px-2 text-[#4a172c]">
        <FloralSpray id="scratch-left" embossed className="pointer-events-none absolute top-0 left-0 -z-10 w-[28%] opacity-80" />
        <FloralSpray id="scratch-right" embossed className="pointer-events-none absolute right-0 bottom-0 -z-10 w-[28%] rotate-180 opacity-80" />
        <div aria-hidden={!revealed} className="py-2">
          <p ref={revealedTitle} tabIndex={-1} className={`font-serif text-[clamp(26px,4.3vw,43px)] leading-none font-bold focus-visible:outline-2 focus-visible:outline-offset-2 ${revealed ? 'motion-safe:animate-[card-rise_.55s_ease-out_both]' : ''}`}>19 April 2027</p>
          <p className="mt-1 text-sm font-semibold">Monday · Ambala Cantt</p>
        </div>
        <canvas ref={canvas} width={foilWidth} height={foilHeight} aria-hidden={revealed}
          role="button" tabIndex={revealed ? -1 : 0} aria-label="Reveal the wedding date"
          onKeyDown={event => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault()
              reveal(true)
            }
          }}
          className={`absolute inset-0 h-full w-full touch-none transition-opacity duration-700 ${revealed ? 'pointer-events-none opacity-0' : 'cursor-crosshair'}`}
          onPointerDown={event => {
            if (!event.isPrimary || event.button !== 0) return
            event.currentTarget.setPointerCapture(event.pointerId)
            scratch(event)
          }}
          onPointerMove={event => { if (gesture.current?.id === event.pointerId) scratch(event) }}
          onLostPointerCapture={() => { gesture.current = null }}
          onPointerUp={() => { gesture.current = null }}
          onPointerCancel={() => { gesture.current = null }}
        />
        {revealed && <span aria-hidden="true" className="pointer-events-none absolute inset-0 motion-safe:animate-[foil-flash_.8s_ease-out_both] bg-[linear-gradient(110deg,transparent_30%,#fff9e9_50%,transparent_70%)] opacity-0" />}
      </div>
      <div className="mt-2 h-[2px] overflow-hidden rounded-full bg-[#dcbc98]/50" aria-hidden="true">
        <div className="h-full bg-[#9a4e3b] transition-[width] duration-150" style={{ width: `${progress}%` }} />
      </div>
      <div className="flex min-h-11 flex-wrap items-center justify-between gap-x-1 px-1 text-sm text-muted">
        <span>{revealed ? 'The date is yours!' : 'Use your finger to reveal'}</span>
        {revealed && <button onClick={saveDate} className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 font-semibold text-wine underline underline-offset-4"><Icon name="calendar" size={16} /> Save date</button>}
      </div>
      <p className="sr-only" role="status">{revealed ? 'Wedding date revealed: Monday, 19 April 2027, in Ambala Cantt.' : ''}</p>
    </div>
    {revealed && <div className="motion-safe:animate-[card-rise_.65s_ease-out_both]"><Countdown /></div>}
    {burstOrigin && <RevealPetals origin={burstOrigin} />}
  </div>
}

function saveDate() {
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
  const data = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Chahat and Ashish//Wedding//EN', 'BEGIN:VEVENT', 'UID:ashish-chahat-wedding-20270419@invitation', `DTSTAMP:${stamp}`, 'DTSTART;VALUE=DATE:20270419', 'DTEND;VALUE=DATE:20270420', 'SUMMARY:Chahat Rehan & Ashish Rajput | Wedding Day', `LOCATION:${venue.replace(',', '\\,')}`, 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n')
  const url = URL.createObjectURL(new Blob([data], { type: 'text/calendar;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'chahat-and-ashish-wedding.ics'
  link.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export default function App() {
  const invitation = useRef<HTMLDivElement>(null)
  const [shareStatus, setShareStatus] = useState('')
  useEffect(() => {
    if (!invitation.current || !('IntersectionObserver' in window)) return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const animations = new Map<Element, Animation>()
    const shown = new WeakSet<Element>()
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const target = entry.target
        if (!entry.isIntersecting) {
          shown.delete(target)
          continue
        }
        if (entry.intersectionRatio < .16 || shown.has(target)) continue
        shown.add(target)
        if (reducedMotion.matches || typeof target.animate !== 'function') continue
        animations.get(target)?.cancel()
        const from = entry.boundingClientRect.top < (entry.rootBounds?.top ?? 0) ? -1 : 1
        const distance = target.matches('article') ? 48 : 34
        const animation = target.animate([
          { opacity: .52, transform: `translateY(${distance * from}px) scale(.956)` },
          { opacity: 1, transform: 'translateY(0) scale(1)' },
        ], { duration: 850, easing: 'cubic-bezier(.16,1,.3,1)' })
        animations.set(target, animation)
        animation.onfinish = () => { if (animations.get(target) === animation) animations.delete(target) }
      }
    }, { threshold: [0, .16] })
    invitation.current.querySelectorAll('section:not(#celebrations):not([aria-label="Wedding invitation cover"]), #celebrations [data-scroll-motion], #celebrations article, footer').forEach(node => observer.observe(node))
    function cancelMotion() {
      if (!reducedMotion.matches) return
      animations.forEach(animation => animation.cancel())
      animations.clear()
    }
    reducedMotion.addEventListener('change', cancelMotion)
    return () => {
      observer.disconnect()
      reducedMotion.removeEventListener('change', cancelMotion)
      animations.forEach(animation => animation.cancel())
    }
  }, [])
  async function share() {
    const url = new URL(window.location.href)
    url.hash = ''
    try {
      await navigator.clipboard.writeText(url.href)
      setShareStatus('Invitation link copied.')
    } catch {
      setShareStatus('Copy the address from your browser to share the invitation.')
    }
  }
  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,#f3dbcb,#e3c2ad)] text-wine sm:py-4">
      <div id="invitation" ref={invitation} className="mx-auto w-full max-w-[520px] bg-[#f8edda] shadow-[0_0_60px_#693b2d3d]">
      <main>
        <WeddingCover />
        <div className="relative isolate bg-[radial-gradient(#97654725_.65px,transparent_.65px)] bg-[size:7px_7px] px-[11px]">
          <Brocade className="absolute inset-y-0 left-0 !h-full w-[11px] border-y-0 border-r" />
          <Brocade className="absolute inset-y-0 right-0 !h-full w-[11px] border-y-0 border-l" />
          <section id="family-invitation" aria-labelledby="family-heading" className="relative isolate overflow-hidden px-5 py-14 text-center sm:px-8">
            <FloralSpray id="family-left" className="pointer-events-none absolute -top-2 -left-1 -z-10 w-[98px] opacity-75" />
            <FloralSpray id="family-right" className="pointer-events-none absolute -top-2 -right-1 -z-10 w-[98px] -scale-x-100 opacity-75" />
            <div className="mb-3 flex justify-center text-bronze"><Flower size={31} /></div>
            <p className={`${label} text-bronze`}>From the bride’s family</p>
            <h2 id="family-heading" className="mt-3 font-serif text-5xl leading-[.9] font-semibold tracking-[-.04em]">You’re Invited</h2>
            <p className="mx-auto mt-5 max-w-[290px] text-[15px] leading-relaxed text-muted">The Rehan family warmly invites you to celebrate the wedding of our daughter</p>
            <p className="mt-5 font-serif text-[35px] leading-none font-semibold">Chahat Rehan <span className="mx-0.5 text-[.7em] text-bronze fg-inline-italic italic">&amp;</span> Ashish Rajput</p>
          </section>
          <Brocade />
          <section aria-labelledby="portraits-heading" className="relative isolate overflow-hidden px-5 pt-11 pb-12 text-center sm:px-8">
            <p className={`${label} text-bronze`}>Bride &amp; Groom</p>
            <h2 id="portraits-heading" className="mt-2 font-serif text-5xl leading-none font-semibold tracking-[-.045em]">Meet the Couple</h2>
            <div className="mx-auto mt-8 grid max-w-[390px] grid-cols-2 items-start gap-4 sm:gap-7">
              {portraits.map(person => <Portrait key={person.name} person={person} />)}
            </div>
          </section>
          <Brocade />
          <section id="wedding-date" aria-labelledby="date-heading" className="scroll-mt-3 bg-[#f2e0c9]/65 px-4 py-11 text-center sm:px-8">
            <div className="mb-3 flex justify-center text-bronze"><Flower size={24} /></div>
            <p className={`${label} text-bronze`}>A little surprise</p>
            <h2 id="date-heading" className="mt-2 font-serif text-5xl leading-none font-semibold tracking-[-.045em]">Save the Date</h2>
            <p className="mx-auto mt-3 mb-5 max-w-[290px] text-[15px] leading-relaxed text-muted">Scratch the gold card to reveal our wedding date.</p>
            <ScratchCard />
          </section>
          <Brocade />

        <section id="celebrations" aria-labelledby="celebrations-title" className="scroll-mt-3 px-4 pt-12 pb-14 sm:px-8">
          <div className="mx-auto max-w-[1040px]">
            <div data-scroll-motion className="mb-10 text-center">
              <div className="mb-3 flex items-center justify-center gap-3 text-bronze"><span className="h-px w-7 bg-bronze/45" /><Flower size={19} /><span className="h-px w-7 bg-bronze/45" /></div>
              <p className={`${label} text-bronze`}>The wedding programme</p>
              <h2 id="celebrations-title" className="mt-2 font-serif text-5xl leading-[.9] font-semibold tracking-[-.045em] sm:text-6xl">The Celebrations</h2>
              <p className="mt-3 text-[15px] leading-6 text-muted">Warm up your singing voice and bring your best dance moves. It won’t feel like a family wedding without you!</p>
            </div>
            <nav aria-label="Jump to a celebration date" className="mx-auto mb-9 flex flex-wrap justify-center gap-2">
              {celebrationDays.map(({ day }) => <a key={day} href={`#april-${day}`} className="inline-flex min-h-11 items-center rounded-sm border border-line px-4 text-sm font-semibold hover:bg-[#f3e1d9]">{day} April</a>)}
            </nav>
            <div className="grid gap-7">
              {celebrationDays.map(({ day, weekday, title, color, events }) => (
                <article key={day} id={`april-${day}`} className="relative scroll-mt-5 rounded-sm border border-[#b08757] px-3 pt-6 pb-5 shadow-[inset_0_0_0_4px_#e9c897,0_6px_15px_#6a36231d] transition-[border-color,box-shadow] target:border-bronze target:shadow-[0_6px_28px_#551c3221] sm:px-6" style={{ backgroundColor: color }}>
                  <Brocade className="absolute -inset-x-1 -top-1 rounded-full" />
                  <Brocade className="absolute -inset-x-1 -bottom-1 rounded-full" />
                  <div className="flex items-center gap-3 border-b border-wine/20 pb-4 sm:gap-6">
                    <time dateTime={`2027-04-${day}`} className="flex min-w-12 flex-col items-center border-r border-wine/20 pr-2 text-bronze sm:pr-5">
                      <span className="font-serif text-[49px] leading-[.85]">{day}</span><span className={`${label} mt-2`}>Apr</span>
                    </time>
                    <div>
                      <p className={`${label} text-bronze`}>{weekday}</p>
                      <h3 className="mt-1 font-serif text-[31px] leading-[.95] tracking-[-.025em] sm:text-[38px]">{title}</h3>
                    </div>
                  </div>
                  <ul className="divide-y divide-wine/15">
                    {events.map(event => <li key={event.ritual} className="grid grid-cols-[63px_1fr] items-start gap-2 pt-4 pb-3 sm:grid-cols-[78px_1fr]">
                      <time dateTime={event.dateTime} className="pt-1 text-sm font-semibold text-bronze">{event.time ?? <br />}</time>
                      <div><h4 className="font-serif text-[26px] leading-none font-semibold">{event.name}</h4><p className="mt-1 text-sm text-muted">{event.ritual}</p></div>
                    </li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>
        <Brocade />
        <section id="venue" aria-labelledby="venue-title" className="scroll-mt-3 bg-[#f3e3cd] px-5 py-11 sm:px-8">
          <div className="mx-auto grid items-center gap-7 text-center">
            <div>
              <div className="mb-3 flex justify-center text-bronze"><Flower size={26} /></div>
              <p className={`${label} text-bronze`}>The venue</p>
              <h2 id="venue-title" className="mt-2 font-serif text-[clamp(42px,8vw,57px)] leading-[.93] font-semibold tracking-[-.045em]">Regenta Marrievilla</h2>
              <p className="mt-3 text-[17px] text-muted">Ambala Cantt</p>
              <a href={mapUrl} target="_blank" rel="noopener noreferrer" className={`${button} mt-6 bg-wine text-paper hover:bg-[#6f233f]`} aria-label="Find Marivila Rajendra on Google Maps (opens in a new tab)">Find on Google Maps <Icon name="arrow" /></a>
            </div>
            <div className="mx-auto w-full max-w-[190px]"><InvitationArt /></div>
          </div>
        </section>
        <Brocade />
        </div>
      </main>
      <footer className="border-t border-gold bg-[#542032] px-5 py-12 text-center text-paper">
        <div className="mb-3 flex justify-center text-[#e4c28b]"><Flower size={28} /></div>
        <p className={`${label} text-[#e4c28b]`}>With love</p>
        <p className="mt-2 font-serif text-5xl">The Rehan Family</p>
        <p className="mt-3 text-[15px]">We can’t wait to celebrate Chahat and Ashish with you.</p>
        <p className="mt-4 inline-block max-w-full rounded-full border border-gold/60 px-3 py-1.5 text-sm font-semibold break-all text-gold">{weddingHashtag}</p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <button type="button" onClick={saveDate} className={`${button} cursor-pointer border border-[#e4c28b]/75 hover:bg-white/10`}><Icon name="calendar" /> Save the date</button>
          <button type="button" onClick={share} className={`${button} cursor-pointer border border-[#e4c28b]/75 hover:bg-white/10`}><Icon name="link" /> Copy invitation link</button>
        </div>
        <p role="status" className="mt-2 min-h-5 text-sm">{shareStatus}</p>
      </footer>
      </div>
    </div>
  )
}
