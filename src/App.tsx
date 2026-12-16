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

function PavilionFrieze() {
  return <svg viewBox="0 0 1000 184" preserveAspectRatio="xMidYMax meet" aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-1 -z-10 mx-auto w-full min-w-[620px] max-w-[1150px] text-[#bd7549]/55">
    <defs>
      <g id="pavilion" fill="none" stroke="currentColor">
        <path d="M0 36C25 32 28 5 62 0c34 5 37 32 62 36ZM0 36h124v7H0ZM9 43v84m8-84v84m90-84v84m8-84v84M0 127h124v6H0Zm-6 6h136m-145 6h154M17 95V67c9-2 13-12 20-18 8 6 13 16 25 18 12-2 17-12 25-18 7 6 11 16 20 18v28M62 67v60M24 36C34 19 46 7 62 0c16 7 28 19 38 36M45 36Q52 10 62 0q10 10 17 36M57 0l5-10 5 10" />
        <path d="M2 39h120m-110 9v75m100-75v75M19 86h40m7 0h39" strokeDasharray="2 2" />
      </g>
    </defs>
    <path d="M0 157h1000M0 163h1000M0 174h1000" fill="none" stroke="currentColor" />
    {[[18,16,1],[152,50,.72],[255,58,.67],[354,50,.72],[435,16,1.05],[562,50,.72],[659,58,.67],[752,50,.72],[858,16,1]].map(([x,y,s],i) => <use key={i} href="#pavilion" transform={`translate(${x} ${y}) scale(${s})`} />)}
  </svg>
}

function EnvelopeCover() {
  const [opened, setOpened] = useState(false)
  const letter = useRef<HTMLHeadingElement>(null)

  function open() {
    setOpened(true)
    requestAnimationFrame(() => letter.current?.focus({ preventScroll: true }))
  }

  return (
    <section aria-label="Open the wedding invitation" className="relative isolate grid min-h-[min(770px,calc(100svh-62px))] place-items-center overflow-hidden border-b-2 border-[#ba7845] bg-[radial-gradient(ellipse_at_50%_35%,#8e2928_0%,#671818_53%,#410b0e_100%)] px-5 pt-14 pb-18 text-center text-paper sm:px-10 sm:py-14">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(#ffe7ac2b_0.65px,transparent_0.65px)] bg-[size:8px_8px]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-2 -z-10 border border-gold/65 sm:inset-3" />
      <svg viewBox="0 0 1200 320" preserveAspectRatio="none" aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[43%] w-full text-[#e4ac65]">
        <path d="M-10 266Q12 201 70 196q10-60 109-66 32-53 143-55 47-42 119-37 101-2 159-38 58 36 159 38 72-5 119 37 111 2 143 55 99 6 109 66 58 5 80 70" fill="none" stroke="#3b0b0d" strokeWidth="11" />
        <path d="M-10 266Q12 201 70 196q10-60 109-66 32-53 143-55 47-42 119-37 101-2 159-38 58 36 159 38 72-5 119 37 111 2 143 55 99 6 109 66 58 5 80 70" fill="none" stroke="currentColor" strokeWidth="2.4" />
        <path d="M-10 266Q12 201 70 196q10-60 109-66 32-53 143-55 47-42 119-37 101-2 159-38 58 36 159 38 72-5 119 37 111 2 143 55 99 6 109 66 58 5 80 70" transform="translate(0 10)" fill="none" stroke="currentColor" strokeWidth="1" />
      </svg>
      <PavilionFrieze />
      <FloralSpray id="cover-upper-left" className="pointer-events-none absolute -top-[2%] -left-4 -z-10 w-[clamp(144px,26vw,375px)] drop-shadow-[0_8px_12px_#38090d88]" />
      <FloralSpray id="cover-upper-right" className="pointer-events-none absolute -top-[2%] -right-4 -z-10 w-[clamp(144px,26vw,375px)] -scale-x-100 drop-shadow-[0_8px_12px_#38090d88]" />
      <FloralSpray id="cover-lower-left" className="pointer-events-none absolute -bottom-[4%] -left-6 -z-10 w-[clamp(150px,23vw,330px)] -scale-y-100" />
      <FloralSpray id="cover-lower-right" className="pointer-events-none absolute -right-6 -bottom-[4%] -z-10 w-[clamp(150px,23vw,330px)] rotate-180" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        {[[14,28],[24,58],[76,21],[86,43],[73,74],[9,60],[92,55],[31,15]].map(([x,y], i) => <span key={i} className="absolute h-2.5 w-1.5 rounded-[70%_25%] bg-[#df9173] opacity-70 shadow-[0_0_6px_#f3a38770] motion-safe:animate-[petal-drift_3.8s_ease-out_both]" style={{ left: `${x}%`, top: `${y}%`, rotate: `${i*32}deg`, animationDelay: `${i * .12}s` }} />)}
      </div>

      <div className="mx-auto w-full max-w-[390px]">
        <p className={`${label} mb-4 text-[#ffe2ad]`}>A wedding invitation from the Rehan family</p>
        <div className="relative isolate h-[clamp(385px,59svh,505px)] w-full rounded-md bg-[#e7dac2] text-wine shadow-[0_22px_65px_#310607ba,0_0_0_1px_#e5b172] [perspective:1100px]">
          <div aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-md bg-[radial-gradient(ellipse_at_50%_25%,#fff9ea_0%,#e9dcc2_100%)]">
            <div className="absolute inset-2 rounded-xs border border-[#b18e5a]/55" />
            <div className="absolute inset-0 opacity-35 [background-image:radial-gradient(#ae9366_0.6px,transparent_0.6px)] [background-size:6px_6px]" />
            <FloralSpray id="emboss-bottom-left" embossed className="absolute -bottom-3 -left-2 w-[39%] -scale-y-100 opacity-90" />
            <FloralSpray id="emboss-bottom-right" embossed className="absolute -right-2 -bottom-3 w-[39%] rotate-180 opacity-90" />
            <svg viewBox="0 0 400 220" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[52%] w-full" fill="none"><path d="M0 216 200 14 400 216" stroke="#ac946d" strokeOpacity=".4" /></svg>
          </div>

          <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 top-0 z-10 h-[57%] origin-top transition-[transform,opacity] duration-[900ms] ease-in-out ${opened ? 'pointer-events-none opacity-0 [transform:rotateX(168deg)]' : ''}`}>
            <div className="absolute inset-0 drop-shadow-[0_5px_5px_#4e321c60]">
              <div className="absolute inset-0 overflow-hidden rounded-t-md bg-[linear-gradient(140deg,#f8efdb,#fff9e9_60%,#e1d1b4)] [clip-path:polygon(0_0,100%_0,100%_15%,50%_100%,0_15%)]">
                <FloralSpray id="emboss-top-left" embossed className="absolute -top-2 -left-2 w-[46%]" />
                <FloralSpray id="emboss-top-right" embossed className="absolute -top-2 -right-2 w-[46%] -scale-x-100" />
              </div>
            </div>
          </div>

          {!opened ? <>
            <button type="button" onClick={open} aria-label="Tap to open the wedding invitation" className="group absolute top-[55%] left-1/2 z-20 grid -translate-x-1/2 -translate-y-1/2 cursor-pointer justify-items-center gap-2 rounded-full p-2 focus-visible:outline-[#5c162b]">
              <span className="mb-1 whitespace-nowrap text-sm font-semibold tracking-[.17em] text-[#67452f]">Tap to open</span>
              <span className="relative grid size-[91px] place-items-center rounded-[44%_48%_45%_49%] border-2 border-[#9d4548] bg-[radial-gradient(circle_at_34%_21%,#a64348,#5f1425_61%,#410a18)] font-serif text-[39px] leading-none text-[#ffe4ac] shadow-[0_7px_14px_#4e221d70,inset_0_0_0_3px_#541024] transition-transform group-hover:scale-105 group-active:scale-95">
                <span aria-hidden="true" className="absolute inset-[8px] rounded-full border border-[#da995d]/60" />
                <span>C<i className="text-[.55em]">&amp;</i>A</span>
              </span>
            </button>
            <div className="absolute inset-x-8 bottom-[10%] grid justify-items-center gap-1.5">
              <span className="text-bronze"><Flower size={18} /></span>
              <h1 className="font-serif text-[clamp(34px,4vw,45px)] leading-none tracking-[-.04em]">Chahat <i>&amp;</i> Ashish</h1>
              <p className="text-sm text-[#684a3e]">The wedding invitation</p>
            </div>
          </> : <div className="absolute inset-[5%] z-20 flex flex-col items-center justify-center rounded-sm border border-[#b88a54]/75 bg-[radial-gradient(ellipse_at_top,#fffaf0,#fff3de)] px-4 py-6 shadow-[0_9px_25px_#84644938] motion-safe:animate-[letter-unfold_.85s_ease-out_both]">
            <span className="text-bronze"><Flower size={32} /></span>
            <p className={`${label} mt-5 text-bronze`}>The Rehan family invites you</p>
            <h1 ref={letter} tabIndex={-1} className="mt-4 font-serif text-[clamp(42px,6vw,57px)] leading-[.89] tracking-[-.05em] focus-visible:outline-2 focus-visible:outline-offset-4">Chahat Rehan <i className="my-1 block text-[.64em] text-bronze">&amp;</i> Ashish Rajput</h1>
            <p className="mt-4 text-sm text-muted">Marivila Rajendra · Ambala Cantt</p>
            <a href="#wedding-date" className={`${button} mt-5 bg-wine px-4 text-paper hover:bg-[#702038]`}>Discover the wedding date <Icon name="down" size={16} /></a>
          </div>}
        </div>
        <a href="#wedding-date" className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-sm bg-[#530f15]/85 px-3 text-sm font-semibold text-[#ffe2ad] hover:text-white">{opened ? 'Continue to the invitation' : 'Skip to the invitation'} <Icon name="down" size={16} /></a>
      </div>
    </section>
  )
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
      <header className="border-b border-gold/35 bg-[#420e13] text-paper">
        <div className="mx-auto flex min-h-[61px] max-w-[1290px] items-center justify-between gap-3 px-5 sm:px-10">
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
        <EnvelopeCover />
        <section id="wedding-date" aria-labelledby="couple" className="relative isolate scroll-mt-4 overflow-hidden border-b border-[#b88e63]/50 bg-[radial-gradient(ellipse_at_58%_26%,#fff7e6_0%,#f5e5cd_100%)] text-wine">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(#f5cca01f_0.75px,transparent_0.75px)] bg-[size:9px_9px]" />
          <Embroidery className="pointer-events-none absolute -top-48 -left-42 -z-10 w-[440px] text-bronze/18" />
          <Embroidery className="pointer-events-none absolute -right-44 -bottom-40 -z-10 w-[490px] text-bronze/18" />
          <div className="mx-auto grid min-h-[620px] max-w-[1230px] items-center gap-10 px-5 pt-13 pb-10 text-center md:grid-cols-2 md:gap-5 md:px-10 md:py-14">
            <div className="mx-auto w-full max-w-[600px] motion-safe:animate-[card-rise_.7s_ease-out_both]">
              <div className="mb-5 flex items-center justify-center gap-3 text-bronze"><span className="h-px w-9 bg-bronze/50" /><Flower size={22} /><span className="h-px w-9 bg-bronze/50" /></div>
              <p className={`${label} text-bronze`}>From the bride’s family</p>
              <h2 id="couple" className="mt-4 font-serif text-[clamp(52px,6.8vw,91px)] leading-[.85] tracking-[-.05em]">Save Our Date</h2>
              <p className="mx-auto mt-6 max-w-[370px] text-[16px] leading-7 text-muted">Please join us as we celebrate the wedding of our daughter Chahat Rehan to Ashish Rajput.</p>
              <a href="#celebrations" className={`${button} mt-6 bg-wine text-paper hover:bg-[#702038]`}>Explore the celebrations <Icon name="arrow" /></a>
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
