import { useState } from 'react'

const chapters = [
  { day: '11', weekday: 'Sunday', title: 'The Prelude', color: '#f1e9d9', events: [
    { time: '1:00 PM', dateTime: '2027-04-11T13:00', name: 'Threads of Tradition', ritual: 'Bengal Ceremony' },
    { time: '4:00 PM', dateTime: '2027-04-11T16:00', name: 'Songs of Blessing', ritual: 'Kirtan' },
  ] },
  { day: '17', weekday: 'Saturday', title: 'An Evening in Rhythm', color: '#e6ebdf', events: [
    { time: '7:00 PM', dateTime: '2027-04-17T19:00', name: 'A Little Moonlight & Music', ritual: 'Sangeet' },
  ] },
  { day: '18', weekday: 'Sunday', title: 'In Full Bloom', color: '#f3e7dd', events: [
    { time: '12:00 PM', dateTime: '2027-04-18T12:00', name: 'Love, Etched in Henna', ritual: 'Mehendi' },
    { time: '8:00 PM', dateTime: '2027-04-18T20:00', name: 'To the Beat of Our Hearts', ritual: 'Dholki Night' },
    { time: '9:00 PM', dateTime: '2027-04-18T21:00', name: 'A Touch of Gold', ritual: 'Haldi' },
  ] },
  { day: '19', weekday: 'Monday', title: 'The Wedding Day', color: '#e5ece2', events: [
    { time: '9:00 AM', dateTime: '2027-04-19T09:00', name: 'Bangles & Blessings', ritual: 'Chooda Ceremony' },
    { time: '10:00 PM', dateTime: '2027-04-19T22:00', name: 'Seven Steps to Forever', ritual: 'Phere' },
  ] },
]

const label = 'font-sans text-[12px] font-semibold uppercase tracking-[.23em]'
const button = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-sm px-6 text-sm font-semibold transition-colors'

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
      <linearGradient id="arch-wash" x2="0.9" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#143b34"/><stop offset="1" stopColor="#245447"/></linearGradient>
      <pattern id="block-print" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M14 7q0 7 7 7-7 0-7 7 0-7-7-7 7 0 7-7Z" fill="none" stroke="#d9c291" strokeOpacity=".18" strokeWidth=".65"/><circle cx="0" cy="0" r="1" fill="#d9c291" fillOpacity=".32"/></pattern>
      <g id="leaf"><path d="M0 0Q9-16 25-11Q19 2 0 0Z" fill="currentColor"/><path d="M1 0 21-9" stroke="#e4d3a1" strokeOpacity=".55" strokeWidth=".7"/></g>
      <g id="bloom">
        {[0,45,90,135,180,225,270,315].map(angle => <ellipse key={angle} rx="4.3" ry="8.3" cy="-8" transform={`rotate(${angle})`} fill="currentColor" stroke="#f2d49e" strokeWidth=".7"/>)}
        <circle r="5" fill="#e9c47f"/><circle r="2.3" fill="#814d3b"/>
      </g>
      <g id="bud"><path d="M0 3Q-9-1-9-9q5 1 8 5-2-6 1-12 4 6 2 12 3-4 8-5Q9-1 0 3Z" fill="currentColor" stroke="#f0d19a" strokeWidth=".65"/></g>
      <g id="vine">
        <path d="M251 472C186 448 103 443 92 377c-9-55 25-83 19-132-4-32-23-52-10-83m32 277c-24-39-1-79 18-107 19-29 20-49 12-69m-62 128c-34-15-40-49-29-76m102 139c5-27 31-45 54-52M108 239c16-27 5-54 24-75" fill="none" stroke="#c3ac76" strokeWidth="1.35"/>
        {[[104,186,-116],[104,216,193],[112,251,-67],[106,281,189],[99,309,-56],[92,333,188],[91,365,-57],[104,399,156],[124,428,-46],[151,445,159],[182,454,-60],[210,462,154],[133,402,-30],[136,367,194],[150,337,-46],[161,310,191],[165,289,-37],[74,355,215],[74,330,-74],[184,432,-103],[202,414,-45],[121,202,-15]].map(([x,y,r], i) => <use key={i} href="#leaf" color={i%3===0 ? '#9ca779' : i%3===1 ? '#6f946e' : '#567e62'} transform={`translate(${x} ${y}) rotate(${r}) scale(${i%4===0 ? .8 : 1})`}/>)}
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
    <path d={arch} transform="translate(13 11) scale(.95 .947)" fill="#193f36" stroke="#d0ac73" strokeWidth="1.4"/>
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

function saveDate() {
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
  const data = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Ashish and Chahat//Wedding//EN', 'BEGIN:VEVENT', 'UID:ashish-chahat-wedding-20270419@invitation', `DTSTAMP:${stamp}`, 'DTSTART;VALUE=DATE:20270419', 'DTEND;VALUE=DATE:20270420', 'SUMMARY:Ashish Rajput & Chahat Rehan | Wedding Day', 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n')
  const url = URL.createObjectURL(new Blob([data], { type: 'text/calendar;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'ashish-and-chahat-wedding.ics'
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
    <div id="invitation" className="min-h-screen bg-paper text-forest">
      <header className="border-b border-line">
        <div className="mx-auto flex min-h-[72px] max-w-[1330px] items-center justify-between gap-3 px-5 sm:px-10">
          <a href="#invitation" aria-label="Ashish and Chahat, invitation" className="flex min-h-11 items-center gap-2 font-serif text-[28px] leading-none sm:gap-3">
            <span className="text-bronze"><Flower /></span><span>A <i className="text-bronze">&amp;</i> C</span>
          </a>
          <nav aria-label="Invitation navigation" className="flex items-center gap-4 sm:gap-9">
            <a href="#invitation" className="hidden min-h-11 items-center text-sm font-semibold hover:underline sm:inline-flex">Invitation</a>
            <a href="#celebrations" className="inline-flex min-h-11 items-center text-sm font-semibold hover:underline">Celebrations</a>
            <button type="button" onClick={saveDate} className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-sm border border-bronze/60 px-3 text-sm font-semibold hover:bg-[#ede3d2] sm:px-4"><Icon name="calendar" size={16} /> Save the date</button>
          </nav>
        </div>
      </header>

      <main>
        <section aria-labelledby="couple" className="relative isolate overflow-hidden border-b border-line bg-[radial-gradient(ellipse_at_74%_35%,#eee4d0_0%,#f8f3e8_54%,#f8f3e8_100%)]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-35 [background-image:radial-gradient(#a68a60_0.65px,transparent_0.65px)] [background-size:8px_8px]" />
          <div className="mx-auto grid min-h-[650px] max-w-[1290px] items-center gap-10 px-6 pt-14 pb-9 text-center md:grid-cols-2 md:gap-4 md:px-10 md:py-10">
            <div className="mx-auto w-full max-w-[600px]">
              <div className="mb-5 flex items-center justify-center gap-3 text-bronze"><span className="h-px w-8 bg-bronze/50" /><Flower size={22} /><span className="h-px w-8 bg-bronze/50" /></div>
              <p className={`${label} text-bronze`}>Together with our families</p>
              <h1 id="couple" className="mt-5 font-serif text-[clamp(49px,7.1vw,105px)] leading-[.84] font-medium tracking-[-.05em]">
                <span className="block">Ashish Rajput</span>
                <span className="my-2 block text-[.63em] leading-[.9] font-normal text-bronze italic">&amp;</span>
                <span className="block">Chahat Rehan</span>
              </h1>
              <p className="mx-auto mt-7 max-w-[355px] text-[15px] leading-6 text-muted">With full hearts, we invite you to celebrate our wedding and the traditions that bring our families together.</p>
              <div className="mt-6 flex items-center justify-center gap-3 text-bronze sm:gap-4">
                <span className="h-px w-7 bg-bronze/45 sm:w-11" />
                <time dateTime="2027-04-19" className={label}>Monday, 19 April 2027</time>
                <span className="h-px w-7 bg-bronze/45 sm:w-11" />
              </div>
              <a href="#celebrations" className={`${button} mt-7 bg-forest text-paper hover:bg-[#2b5348]`}>Explore the celebrations <Icon name="arrow" /></a>
            </div>
            <figure className="relative mx-auto flex w-full max-w-[575px] flex-col items-center">
              <InvitationArt />
              <figcaption className={`${label} mt-2 text-bronze`}>A wedding in four chapters</figcaption>
            </figure>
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
              {chapters.map(({ day }) => <a key={day} href={`#april-${day}`} className="inline-flex min-h-11 items-center rounded-sm border border-line px-4 text-sm font-semibold hover:bg-[#ede3d2]">{day} April</a>)}
            </nav>
            <div className="grid gap-5 md:grid-cols-2">
              {chapters.map(({ day, weekday, title, color, events }, index) => (
                <article key={day} id={`april-${day}`} className="scroll-mt-5 rounded-sm border border-line p-5 sm:p-7" style={{ backgroundColor: color }}>
                  <div className="flex items-center gap-4 border-b border-forest/20 pb-4 sm:gap-6">
                    <time dateTime={`2027-04-${day}`} className="flex min-w-13 flex-col items-center border-r border-forest/20 pr-4 text-bronze sm:pr-6">
                      <span className="font-serif text-[49px] leading-[.85]">{day}</span><span className={`${label} mt-2`}>Apr</span>
                    </time>
                    <div>
                      <p className={`${label} text-bronze`}>Chapter 0{index+1} <span className="mx-0.5">·</span> {weekday}</p>
                      <h3 className="mt-1 font-serif text-[34px] leading-[.95] tracking-[-.025em] sm:text-[39px]">{title}</h3>
                    </div>
                  </div>
                  <ul className="divide-y divide-forest/15">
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
      </main>
      <footer className="border-t border-[#c6a270] bg-forest px-5 py-14 text-center text-paper">
        <div className="mb-3 flex justify-center text-[#e4c28b]"><Flower size={28} /></div>
        <p className={`${label} text-[#e4c28b]`}>With love</p>
        <p className="mt-2 font-serif text-5xl">Ashish <i className="text-[#e4c28b]">&amp;</i> Chahat</p>
        <p className="mt-3 text-[15px]">We can’t wait to celebrate with you.</p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <button type="button" onClick={saveDate} className={`${button} cursor-pointer border border-[#e4c28b]/75 hover:bg-white/10`}><Icon name="calendar" /> Save the date</button>
          <button type="button" onClick={share} className={`${button} cursor-pointer border border-[#e4c28b]/75 hover:bg-white/10`}><Icon name="link" /> Copy invitation link</button>
        </div>
        <p role="status" className="mt-2 min-h-5 text-sm">{shareStatus}</p>
      </footer>
    </div>
  )
}
