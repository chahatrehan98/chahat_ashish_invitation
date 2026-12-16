import { useEffect, useRef, useState, type PointerEvent } from 'react'

const chapters = [
  { day: '11', weekday: 'Sunday', title: 'The Prelude', color: '#f8e9db', events: [
    { time: '1:00 PM', dateTime: '2027-04-11T13:00', name: 'Threads of Tradition', ritual: 'Bengal Ceremony' },
    { time: '4:00 PM', dateTime: '2027-04-11T16:00', name: 'Songs of Blessing', ritual: 'Kirtan' },
  ] },
  { day: '17', weekday: 'Saturday', title: 'An Evening in Rhythm', color: '#f4e3e1', events: [
    { time: '7:00 PM', dateTime: '2027-04-17T19:00', name: 'A Little Moonlight & Music', ritual: 'Sangeet' },
  ] },
  { day: '18', weekday: 'Sunday', title: 'In Full Bloom', color: '#f4e5dc', events: [
    { time: '12:00 PM', dateTime: '2027-04-18T12:00', name: 'Love, Etched in Henna', ritual: 'Mehendi' },
    { time: '8:00 PM', dateTime: '2027-04-18T20:00', name: 'To the Beat of Our Hearts', ritual: 'Dholki Night' },
    { time: '9:00 PM', dateTime: '2027-04-18T21:00', name: 'A Touch of Gold', ritual: 'Haldi' },
  ] },
  { day: '19', weekday: 'Monday', title: 'The Wedding Day', color: '#eee0e5', events: [
    { time: '9:00 AM', dateTime: '2027-04-19T09:00', name: 'Bangles & Blessings', ritual: 'Chooda Ceremony' },
    { time: '10:00 PM', dateTime: '2027-04-19T22:00', name: 'The Promise of Forever', ritual: 'Wedding Ceremony' },
  ] },
]

const label = 'font-sans text-[12px] font-semibold uppercase tracking-[.23em]'
const button = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-sm px-6 text-sm font-semibold transition-colors'
const venue = 'Marivila Rajendra, Ambala Cantt'
const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue)}`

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

const foilWidth = 560
const foilHeight = 146
const brush = 38

function ScratchCard() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const gesture = useRef<{ id: number; x: number; y: number } | null>(null)
  const marks = useRef(new Set<number>())
  const revealedTitle = useRef<HTMLParagraphElement>(null)
  const [progress, setProgress] = useState(0)
  const [revealed, setRevealed] = useState(false)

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

  return <div className="relative mx-auto w-full max-w-[450px] sm:px-4">
    <div className="relative isolate rounded-t-[10rem] rounded-b-md border border-gold/65 bg-[radial-gradient(ellipse_at_top,#8b3650_0%,#571730_60%,#420f25_100%)] px-5 pt-9 pb-6 text-center shadow-[0_28px_85px_#230817b0] sm:px-9 sm:pt-11">
      <div aria-hidden="true" className="pointer-events-none absolute inset-[7px] -z-10 rounded-t-[9.5rem] rounded-b-sm border border-gold/50" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-[13px] -z-10 rounded-t-[9rem] rounded-b-sm border border-gold/20 bg-[radial-gradient(#f6cf9830_0.75px,transparent_0.75px)] bg-[size:9px_9px]" />
      <Embroidery className="pointer-events-none absolute top-[12%] left-[6%] -z-10 w-[30%] text-gold/28" />
      <Embroidery className="pointer-events-none absolute top-[12%] right-[6%] -z-10 w-[30%] text-gold/28" />
      <div className="mx-auto grid size-16 place-items-center rounded-full border border-gold/70 bg-[#60203a] font-serif text-[30px] text-gold shadow-[0_0_0_4px_#edc78a33]">
        <span>C<i className="text-[.63em]">&amp;</i>A</span>
      </div>
      <p className={`${label} mt-6 text-gold`}>A note from the bride</p>
      <h2 className="mt-2 font-serif text-5xl leading-[.9] tracking-[-.04em] text-paper sm:text-[63px]">{revealed ? 'You’re Invited' : 'A Little Secret'}</h2>
      <p className="mt-3 mb-5 text-sm text-[#f2dbc9]">{revealed ? 'Let the celebrations begin.' : 'The date is hiding beneath the gold.'}</p>

      <div className="relative isolate flex min-h-[89px] items-center justify-center overflow-hidden rounded-sm border border-gold/75 bg-[#fff0d7] px-2 text-[#4a172c]">
        <div aria-hidden={!revealed} className="py-2">
          <p ref={revealedTitle} tabIndex={-1} className={`font-serif text-[clamp(26px,4.3vw,43px)] leading-none font-bold focus-visible:outline-2 focus-visible:outline-offset-2 ${revealed ? 'motion-safe:animate-[card-rise_.55s_ease-out_both]' : ''}`}>19 April 2027</p>
          <p className="mt-1 text-sm font-semibold">Monday · Ambala Cantt</p>
        </div>
        <canvas ref={canvas} width={foilWidth} height={foilHeight} aria-hidden="true"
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
      <div className="mt-3 h-[2px] overflow-hidden rounded-full bg-gold/20" aria-hidden="true">
        <div className="h-full bg-gold transition-[width] duration-150" style={{ width: `${progress}%` }} />
      </div>
      <div className="mt-1 flex min-h-11 flex-wrap items-center justify-between gap-x-2 text-sm text-[#f2dbc9]">
        <span>{revealed ? 'The date is yours!' : 'Use your finger or mouse'}</span>
        {revealed ? <button onClick={saveDate} className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 text-gold underline underline-offset-4"><Icon name="calendar" size={16} /> Save date</button>
          : <button type="button" onClick={() => reveal(true)} className="min-h-11 cursor-pointer text-gold underline underline-offset-4 hover:text-paper">Tap to reveal</button>}
      </div>
      <p className="sr-only" role="status">{revealed ? 'Wedding date revealed: Monday, 19 April 2027, in Ambala Cantt.' : ''}</p>
    </div>
    <p className={`${label} mt-5 flex items-center justify-center gap-2 text-gold`}><Flower size={16} /> An invitation from the Rehan family</p>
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
  const [shareStatus, setShareStatus] = useState('')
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
    <div id="invitation" className="min-h-screen bg-paper text-wine">
      <header className="border-b border-gold/25 bg-[#300d20] text-paper">
        <div className="mx-auto flex min-h-[69px] max-w-[1290px] items-center justify-between gap-3 px-5 sm:px-10">
          <a href="#invitation" aria-label="Chahat and Ashish, invitation" className="flex min-h-11 items-center gap-2 font-serif text-[28px] leading-none sm:gap-3">
            <span className="text-gold"><Flower /></span><span>C <i className="text-gold">&amp;</i> A</span>
          </a>
          <nav aria-label="Invitation navigation" className="flex items-center gap-5 sm:gap-9">
            <a href="#invitation" className="hidden min-h-11 items-center text-sm font-semibold hover:underline sm:inline-flex">Invitation</a>
            <a href="#celebrations" className="inline-flex min-h-11 items-center text-sm font-semibold hover:underline">Celebrations</a>
            <a href="#venue" className="inline-flex min-h-11 items-center text-sm font-semibold hover:underline">Venue</a>
          </nav>
        </div>
      </header>

      <main>
        <section aria-labelledby="couple" className="relative isolate overflow-hidden border-b border-gold/55 bg-[radial-gradient(ellipse_at_57%_25%,#69223e_0%,#471328_49%,#300d20_100%)] text-paper">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(#f5cca01f_0.75px,transparent_0.75px)] bg-[size:9px_9px]" />
          <Embroidery className="pointer-events-none absolute -top-48 -left-42 -z-10 w-[440px] text-gold/17 motion-safe:animate-[embroider-turn_3s_ease-out_both]" />
          <Embroidery className="pointer-events-none absolute -right-44 -bottom-40 -z-10 w-[490px] text-gold/18 motion-safe:animate-[embroider-turn_3s_ease-out_reverse_both]" />
          <div className="mx-auto grid min-h-[620px] max-w-[1230px] items-center gap-10 px-5 pt-13 pb-10 text-center md:grid-cols-2 md:gap-5 md:px-10 md:py-14">
            <div className="mx-auto w-full max-w-[600px] motion-safe:animate-[card-rise_.7s_ease-out_both]">
              <div className="mb-5 flex items-center justify-center gap-3 text-gold"><span className="h-px w-9 bg-gold/60" /><Flower size={22} /><span className="h-px w-9 bg-gold/60" /></div>
              <p className={`${label} text-gold`}>The Rehan family invites you</p>
              <h1 id="couple" className="mt-5 font-serif text-[clamp(46px,7vw,100px)] leading-[.84] font-medium tracking-[-.055em]">
                <span className="block">Chahat Rehan</span>
                <span className="my-2 block text-[.67em] leading-[.9] font-normal text-gold italic">&amp;</span>
                <span className="block">Ashish Rajput</span>
              </h1>
              <p className="mx-auto mt-7 max-w-[390px] text-[16px] leading-7 text-[#f2dbc9]">Please join us as we celebrate the wedding of our daughter Chahat to Ashish.</p>
              <a href="#celebrations" className={`${button} mt-7 border border-gold/75 bg-gold text-[#321020] hover:bg-[#ffe0a6]`}>Explore the celebrations <Icon name="arrow" /></a>
            </div>
            <div className="w-full motion-safe:animate-[card-rise_.85s_.12s_ease-out_both]"><ScratchCard /></div>
          </div>
        </section>

        <section id="celebrations" aria-labelledby="celebrations-title" className="scroll-mt-4 px-5 pt-14 pb-20 sm:px-10 sm:pt-17">
          <div className="mx-auto max-w-[1040px]">
            <div className="mb-10 text-center">
              <div className="mb-3 flex items-center justify-center gap-3 text-bronze"><span className="h-px w-7 bg-bronze/45" /><Flower size={19} /><span className="h-px w-7 bg-bronze/45" /></div>
              <p className={`${label} text-bronze`}>The wedding programme</p>
              <h2 id="celebrations-title" className="mt-2 font-serif text-6xl leading-none tracking-[-.045em] sm:text-7xl">The Celebrations</h2>
              <p className="mt-4 text-[15px] leading-6 text-muted">Four dates, eight gatherings, and so many reasons to come together.</p>
            </div>
            <nav aria-label="Jump to a celebration date" className="mx-auto mb-9 flex flex-wrap justify-center gap-2">
              {chapters.map(({ day }) => <a key={day} href={`#april-${day}`} className="inline-flex min-h-11 items-center rounded-sm border border-line px-4 text-sm font-semibold hover:bg-[#f3e1d9]">{day} April</a>)}
            </nav>
            <div className="grid gap-5 md:grid-cols-2">
              {chapters.map(({ day, weekday, title, color, events }, index) => (
                <article key={day} id={`april-${day}`} className="scroll-mt-5 rounded-sm border border-line p-5 transition-[border-color,box-shadow] hover:border-bronze/45 target:border-bronze target:shadow-[0_6px_28px_#551c3221] sm:p-7" style={{ backgroundColor: color }}>
                  <div className="flex items-center gap-4 border-b border-wine/20 pb-4 sm:gap-6">
                    <time dateTime={`2027-04-${day}`} className="flex min-w-13 flex-col items-center border-r border-wine/20 pr-4 text-bronze sm:pr-6">
                      <span className="font-serif text-[49px] leading-[.85]">{day}</span><span className={`${label} mt-2`}>Apr</span>
                    </time>
                    <div>
                      <p className={`${label} text-bronze`}>Chapter 0{index+1} <span className="mx-0.5">·</span> {weekday}</p>
                      <h3 className="mt-1 font-serif text-[34px] leading-[.95] tracking-[-.025em] sm:text-[39px]">{title}</h3>
                    </div>
                  </div>
                  <ul className="divide-y divide-wine/15">
                    {events.map(event => <li key={event.ritual} className="grid grid-cols-[78px_1fr] items-start gap-3 pt-4 pb-3">
                      <time dateTime={event.dateTime} className="pt-1 text-sm font-semibold text-bronze">{event.time}</time>
                      <div><h4 className="font-serif text-[26px] leading-none font-semibold">{event.name}</h4><p className="mt-1 text-sm text-muted">{event.ritual}</p></div>
                    </li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="venue" aria-labelledby="venue-title" className="scroll-mt-4 border-t border-line bg-[#f1e0d7] px-5 py-12 sm:px-10">
          <div className="mx-auto grid max-w-[1040px] items-center gap-8 text-center md:grid-cols-[1fr_.72fr] md:gap-12">
            <div>
              <div className="mb-3 flex justify-center text-bronze"><Flower size={26} /></div>
              <p className={`${label} text-bronze`}>The venue</p>
              <h2 id="venue-title" className="mt-2 font-serif text-[clamp(46px,6vw,76px)] leading-[.93] tracking-[-.045em]">Marivila Rajendra</h2>
              <p className="mt-3 text-[17px] text-muted">Ambala Cantt</p>
              <a href={mapUrl} target="_blank" rel="noopener noreferrer" className={`${button} mt-6 bg-wine text-paper hover:bg-[#6f233f]`} aria-label="Find Marivila Rajendra on Google Maps (opens in a new tab)">Find on Google Maps <Icon name="arrow" /></a>
            </div>
            <div className="mx-auto w-full max-w-[300px]"><InvitationArt /></div>
          </div>
        </section>
      </main>
      <footer className="border-t border-gold bg-[#300d20] px-5 py-14 text-center text-paper">
        <div className="mb-3 flex justify-center text-[#e4c28b]"><Flower size={28} /></div>
        <p className={`${label} text-[#e4c28b]`}>With love</p>
        <p className="mt-2 font-serif text-5xl">The Rehan Family</p>
        <p className="mt-3 text-[15px]">We can’t wait to celebrate Chahat and Ashish with you.</p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <button type="button" onClick={saveDate} className={`${button} cursor-pointer border border-[#e4c28b]/75 hover:bg-white/10`}><Icon name="calendar" /> Save the date</button>
          <button type="button" onClick={share} className={`${button} cursor-pointer border border-[#e4c28b]/75 hover:bg-white/10`}><Icon name="link" /> Copy invitation link</button>
        </div>
        <p role="status" className="mt-2 min-h-5 text-sm">{shareStatus}</p>
      </footer>
    </div>
  )
}
