import { useEffect, useId, useRef, useState } from 'react'
import type { KeyboardEvent, PointerEvent, ReactNode } from 'react'
import { archive, archiveGroups, businessIdea, clusters, contacts, cvUrl, directions, exhibits, featuredExhibits, identityStatement, journey, levels, mindInterests, openTo, places, sampleBids, skillNotes } from './frontier'
import type { Credential, Exhibit } from './frontier'

const assets = '/frontier/'
const mono = 'font-mono text-sm tracking-[.13em] uppercase text-mist'
const wrap = 'mx-auto w-full max-w-[1320px] px-5 sm:px-10 xl:px-16'
const outline = 'inline-flex min-h-11 items-center justify-center gap-3 border border-mist/40 bg-forest/65 px-4 py-2 text-sm font-semibold text-soft transition-colors hover:border-glow hover:bg-deep'
const solid = 'inline-flex min-h-11 items-center justify-center gap-4 border border-glow bg-glow px-5 py-2 text-sm font-bold text-forest transition-colors hover:bg-soft'
const arrowPaths = { arrow: 'M4 12h15m-6-6 6 6-6 6', diagonal: 'M6 18 18 6M8 6h10v10', down: 'M12 4v15m-6-6 6 6 6-6', close: 'm6 6 12 12M18 6 6 18', plus: 'M12 5v14M5 12h14', play: 'm8 5 11 7-11 7z', map: 'm3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15', user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-8 9a8 8 0 0 1 16 0', copy: 'M9 9h11v11H9zM5 15V4h11', check: 'm5 12.5 5 5 9-11' }

function Icon({ name, size = 17 }: { name: keyof typeof arrowPaths; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d={arrowPaths[name]} /></svg>
}

function Mark({ size = 34 }: { size?: number }) {
  const dots = [[16, 3], [28, 7], [24, 12], [32, 17], [26, 29], [18, 22], [14, 32], [7, 26], [3, 15], [8, 11], [4, 4], [15, 15]]
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 35 35" className="shrink-0 text-glow" fill="none"><path d="M4 4 8 11 3 15 7 26 18 22 14 32M8 11l7 4 1-12 12 4-4 5 8 5-6 12-8-7-3-7 9-3 2 17M7 26l8-11" stroke="currentColor" strokeWidth=".8" />{dots.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.15" fill="currentColor" />)}</svg>
}

function Asset({ file, alt, className = '' }: { file: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false)
  return failed ? <div role="img" aria-label={`${alt}: image unavailable`} className={`grid min-h-36 place-items-center bg-deep p-5 text-center text-mist ${className}`}>Image unavailable</div> :
    <img src={assets + file} alt={alt} loading="lazy" decoding="async" onError={() => setFailed(true)} className={className} />
}

function Contours({ className = '' }: { className?: string }) {
  return <svg aria-hidden="true" viewBox="0 0 1000 280" preserveAspectRatio="none" className={className} fill="none" stroke="currentColor">{Array.from({ length: 11 }, (_, i) => <path key={i} d={`M -25 ${86 + i * 15} C 167 ${-16 + i * 15} 265 ${98 + i * 11} 371 ${147 + i * 4} S 560 ${218 + i * 4} 674 ${121 + i * 8} S 889 ${-4 + i * 19} 1025 ${51 + i * 19}`} />)}</svg>
}

function NetworkObject({ selected, horizon = false }: { selected: number; horizon?: boolean }) {
  const glow = useId()
  const points = [[111, 46], [197, 30], [257, 46], [285, 106], [268, 147], [216, 168], [152, 183], [90, 152], [69, 105], [86, 71]]
  return <svg aria-hidden="true" viewBox="0 0 360 206" fill="none" className="mx-auto h-38 w-full max-w-[360px] sm:h-44">
    <defs><radialGradient id={glow}><stop stopColor="#b6d9ce" stopOpacity=".24" /><stop offset="1" stopColor="#426c67" stopOpacity=".05" /></radialGradient></defs>
    <g stroke="#426c67" strokeWidth=".75">
      {[0, 1, 2, 3].map((i) => <ellipse key={i} cx="178" cy="164" rx={82 + i * 12} ry={8 + i * 5} />)}
      <path d="M18 164h324m-164-148v182M42 175 289 24M53 29l259 153" strokeDasharray="2 5" opacity=".55" />
    </g>
    {horizon ? <path d="M38 134Q76 151 111 103T182 83t69-39l44-13M95 115q29-33 62-8t69 11 82-24M71 143q52 6 91-9t85 22l64 1" stroke="#899c77" strokeWidth="1" />
      : <g stroke="#899c77" strokeWidth=".8">
        <path d="M178 21q-58 14-66 59t30 74q22 25 50 11t53-76q16-40-19-62t-48-6Z" fill={`url(#${glow})`} />
        <path d="M178 21q-79 62-31 110t45 34M178 21q6 35 37 77t-23 67M226 27q-91 17-114 53t30 74M245 89q-48 55-116 25M249 69Q185 42 119 55M226 27l-32 35-82 18 35 51 42-13 56-29-30 9-26 20 3 47" />
      </g>}
    {points.map(([x, y], i) => <g key={i} className={i === selected ? 'text-glow' : 'text-teal'} stroke="currentColor">
      <path d={`M${horizon ? 185 : 177} ${horizon ? 124 : 98} Q${x} ${horizon ? 140 : 112} ${x} ${y}`} strokeWidth={i === selected ? 1.25 : .55} />
      {i === selected && <circle cx={x} cy={y} r="8" fill="currentColor" opacity=".16" />}
      <rect x={x - 2.2} y={y - 2.2} width="4.4" height="4.4" transform={`rotate(45 ${x} ${y})`} fill="currentColor" />
    </g>)}
  </svg>
}

function InsightNetwork({ id, label, entries, horizon = false }: { id: string; label: string; entries: readonly (readonly [string, string])[]; horizon?: boolean }) {
  const [selected, setSelected] = useState(0)
  return <div className="mt-9 grid overflow-hidden border border-line bg-forest/80 md:grid-cols-[1.15fr_.85fr]">
    <div className="border-b border-line p-4 sm:p-6 md:border-b-0 md:border-r">
      <p className={`${mono} mb-3`} id={`${id}-label`}>{label}</p>
      <div role="group" aria-labelledby={`${id}-label`} className="grid gap-x-3 sm:grid-cols-2">
        {entries.map(([name], i) => <button type="button" key={name} aria-pressed={selected === i} aria-controls={`${id}-insight`} onClick={() => setSelected(i)}
          className={`flex min-h-11 items-center gap-3 border-b border-line px-2 py-1.5 text-left text-sm transition-colors hover:bg-deep ${selected === i ? 'bg-deep text-glow' : 'text-mist'}`}>
          <span aria-hidden="true" className={`size-2 shrink-0 rotate-45 border border-mist ${selected === i ? 'bg-glow shadow-[0_0_10px_#b6d9ce8c]' : ''}`} />{name}
        </button>)}
      </div>
    </div>
    <div className="relative isolate grid content-center overflow-hidden bg-[#152820] px-4 pb-5 sm:px-6">
      <Contours className="pointer-events-none absolute inset-0 -z-10 size-full text-[#2b473d]" />
      <NetworkObject selected={selected} horizon={horizon} />
      <div id={`${id}-insight`} aria-live="polite" aria-atomic="true" className="min-h-32 border-l border-moss bg-forest/90 p-4">
        <h3 className="font-editorial text-2xl text-glow">{entries[selected][0]}</h3>
        <p className="mt-2 text-sm leading-relaxed text-mist">{entries[selected][1]}</p>
      </div>
    </div>
  </div>
}

function Section({ index, title, children, className = '' }: { index: number; title: string; children: ReactNode; className?: string }) {
  const p = places[index]
  return <section id={p.id} data-location tabIndex={-1} className={`group/zone relative scroll-mt-24 border-t border-line/75 py-16 sm:py-24 lg:py-28 ${className}`} aria-labelledby={`${p.id}-title`}>
    <div className={wrap}>
      <div className={`${mono} mb-4 flex items-center gap-3`}><span className="size-2 shrink-0 rotate-45 border border-mist group-target/zone:bg-glow" />{String(index + 1).padStart(2, '0')} / {p.name}<span aria-hidden="true" className="h-px min-w-5 max-w-24 flex-1 origin-left scale-x-25 bg-moss motion-safe:transition-transform motion-safe:duration-700 group-target/zone:scale-x-100" /></div>
      <h2 id={`${p.id}-title`} className="mb-8 max-w-4xl font-editorial text-[clamp(2.55rem,6vw,5.25rem)] leading-[.99] tracking-[-.025em] sm:mb-10">{title}</h2>
      {children}
    </div>
  </section>
}

function Discovery({ active, visited, onVisit }: { active: string; visited: string[]; onVisit: (id: string) => void }) {
  const explored = places.filter((p) => visited.includes(p.id)).length
  const network = 'M0 183 C29 182 50 157 80 148.4 S174 84 220 84 S312 170.8 360 170.8 S455 103.6 500 103.6 S594 168 640 168 S729 72.8 780 72.8 S874 137.2 920 137.2 S979 123 1000 118'
  return <section id="discovery" tabIndex={-1} aria-labelledby="map-title" className={`${wrap} pb-20 pt-13 sm:pb-25 sm:pt-16`}>
    <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
      <div><div className={`${mono} mb-3 flex items-center gap-3`}><span className="h-px w-6 bg-moss" />Navigation / 07 locations</div><h2 id="map-title" className="font-editorial text-5xl italic leading-none sm:text-6xl">Discovery Map</h2></div>
      <div className="max-w-xs">
        <p className="text-mist">Choose a location to jump to its chapter.</p>
        <div aria-live="polite" className="mt-3">
          <p className={`${mono} flex items-center gap-3 !text-glow`}>Explored {explored} / {places.length}
            <span aria-hidden="true" className="flex gap-1">{places.map((p) => <span key={p.id} className={`size-2 rotate-45 border border-mist ${visited.includes(p.id) ? 'bg-glow shadow-[0_0_8px_#b6d9ce]' : ''}`} />)}</span>
          </p>
          {explored === places.length && <p className="mt-2 flex items-center gap-2 font-editorial text-xl italic text-glow"><span aria-hidden="true" className="size-2 rotate-45 bg-glow motion-safe:animate-signal" />You've mapped the whole frontier.</p>}
        </div>
      </div>
    </div>
    <nav aria-label="Discovery Map" className="relative overflow-hidden border border-line bg-[#13231d]">
      <div className="pointer-events-none absolute inset-0 hidden min-[820px]:block">
        <Contours className="absolute inset-0 h-full w-full text-[#2b473d]" />
        <svg aria-hidden="true" viewBox="0 0 1000 280" preserveAspectRatio="none" className="absolute inset-0 size-full" fill="none">
          <path d="M80 148.4q30 36 66 30m74-94q-33-49-69-35m209 121q25 38 66 40m74-107q29-47 79-53m61 118q36 34 70 19m70-115q33-48 65-45m75 109q-11 30 31 50" stroke="#899c77" />
          <path d={network} className="discovery-route" stroke="#acc8ad" strokeWidth="1.4" />
        </svg>
      </div>
      <ol className="relative space-y-1 px-3 py-4 before:absolute before:bottom-10 before:left-[30px] before:top-10 before:w-px before:bg-teal min-[820px]:h-[280px] min-[820px]:space-y-0 min-[820px]:p-0 min-[820px]:before:hidden">
        {places.map((p, i) => {
          const current = p.id === active
          const was = visited.includes(p.id)
          return <li key={p.id} className="min-[820px]:absolute min-[820px]:w-[14%] min-[820px]:-translate-x-1/2 min-[820px]:-translate-y-[21px]" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
            <a href={`#${p.id}`} aria-current={current ? 'location' : undefined} onClick={() => onVisit(p.id)} className="group relative flex min-h-12 items-center gap-3 px-3 py-1.5 hover:bg-glow/5 min-[820px]:flex-col min-[820px]:gap-0 min-[820px]:px-0">
              <span className="grid size-11 shrink-0 place-items-center max-[819px]:size-3"><span className={`size-2.5 rotate-45 border transition-colors group-hover:bg-glow ${current ? 'border-glow bg-glow shadow-[0_0_14px_#b6d9ceaa]' : was ? 'border-mist bg-moss' : 'border-mist bg-[#172b23]'}`} /></span>
              <span className="bg-[#13231d] px-1 text-sm font-semibold text-soft">{p.name}</span>
              <span className="max-w-36 bg-[#13231d]/95 px-1 text-center text-xs leading-snug text-mist max-[819px]:text-left min-[820px]:mt-1">{p.brief}</span>
              <span className="ml-auto bg-[#13231d] px-1 font-mono text-xs uppercase tracking-wider text-mist min-[820px]:ml-0">{current ? 'Current' : was ? 'Visited' : `0${i + 1} · Unvisited`}</span>
            </a>
          </li>
        })}
      </ol>
    </nav>
  </section>
}

function Concept({ variant }: { variant: number }) {
  return <div className="relative grid aspect-[2/1] place-items-center overflow-hidden border border-line bg-[#152820]">
    <Contours className="absolute inset-0 size-full text-[#2a453b]" />
    <svg aria-hidden="true" viewBox="0 0 280 124" className="relative w-[75%] max-w-[280px] text-mist" fill="none" stroke="currentColor" strokeWidth="1.25">
      {variant === 2 ? <><path d="M40 99h200M40 99V22M49 84l40-24 38 10 34-42 31 13 40-27" /><path d="M58 99V89h18v10m21 0V76h18v23m21 0V84h18v15m22 0V59h18v40m21 0V44h18v55" opacity=".6" /></>
        : variant === 3 ? <><path d="M40 98h200M40 98V20M45 77q26-48 51-21t46 5 42-17 51-18" /><path d="M45 87q20-5 49-7t47-27 45-15 49 1" strokeDasharray="3 5" />{[53, 71, 92, 115, 141, 171, 194, 224].map((x, i) => <circle key={x} cx={x} cy={76 - i * 6 + (i % 3) * 8} r="2" fill="currentColor" />)}</>
        : variant === 4 ? <><rect x="50" y="22" width="180" height="80" rx="2" /><path d="M50 42h180M50 62h180M50 82h180m35-60v80m36-80v80m36-80v80m37-80v80" /><path d="m158 81 18-18 18 7 30-24" strokeWidth="2.5" /></>
        : variant === 6 ? <><path d="m102 41-35 21 35 21m76-42 35 21-35 21m-23-54-30 66" strokeWidth="2" /><path d="M37 25h31m-31 0v20m206 54h-31m31 0V79" /></>
        : variant === 10 ? <><path d="M50 34 140 62M40 62h100M50 90l90-28M140 62l90-28M140 62h100m-110 0 100 28" /><path d="m140 54 8 8-8 8-8-8z" fill="#19372d" strokeWidth="1.5" />{[[50, 34], [40, 62], [50, 90], [230, 34], [240, 62], [230, 90]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="6" fill="#19372d" />)}<path d="M22 112h56M202 112h56" opacity=".5" strokeDasharray="2 5" /></>
        : variant === 9 ? <><path d="M44 83V40h61m42 0h86v43H44m61-54v22h42V29zm-25-7 19 15m-1-19 19 15M74 83l10-12 12 24 12-24 11 12m56-13v26l24-13z" /><circle cx="140" cy="83" r="3" fill="currentColor" /></>
        : <><path d="m60 92 30-50 50 18 56-34 26 63-82-29-80 32m30-50 106-16" />{[[60, 92], [90, 42], [140, 60], [196, 26], [222, 89]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="6" fill="#19372d" />)}</>}
    </svg>
    <span className="absolute bottom-2 right-3 bg-[#152820] px-1 font-mono text-xs uppercase tracking-wider text-mist">Conceptual illustration</span>
  </div>
}

function ProjectVisual({ project, index }: { project: Exhibit; index: number }) {
  return project.image ? <figure className="min-w-0">
    <div className={`grid overflow-hidden border border-line ${index === 5 ? 'grid-cols-2 gap-px bg-line' : index === 1 ? 'aspect-[2/1] bg-[#3d2823]' : 'aspect-[1.85] bg-[#111b17]'}`}>
      <Asset key={project.image} file={project.image} alt={index === 5 ? 'Summer outfit from the OOTD project' : project.caption || project.title} className={`size-full min-h-0 ${index === 1 ? 'object-cover object-[80%_center]' : index === 5 ? 'aspect-[.95] object-cover object-[center_42%]' : 'object-contain'}`} />
      {index === 5 && <Asset file="ootd-layers.webp" alt="Layered outfit from the OOTD project" className="aspect-[.95] size-full min-h-0 object-cover object-[center_42%]" />}
    </div>
    <figcaption className="mt-2 font-mono text-sm text-mist">{project.caption}</figcaption>
  </figure> : <Concept variant={index} />
}

function ExhibitView({ project, index, open, feature = false }: { project: Exhibit; index: number; open: () => void; feature?: boolean }) {
  return <article className={`grid min-w-0 items-center gap-5 border-t border-line py-7 ${feature ? (index === 1 ? 'md:grid-cols-[1fr_1.18fr] md:bg-[#251f1b]/55 md:px-5' : 'md:grid-cols-[1.18fr_1fr]') + ' md:gap-10 md:py-10' : ''}`}>
    <div className={feature && index === 1 ? 'md:order-2' : ''}><ProjectVisual project={project} index={index} /></div>
    <div>
      <p className={`${mono} mb-2`}>Exhibit {String(index + 1).padStart(2, '0')} <span className="text-stone">· {project.tag}</span>{project.featured && <span className="ml-2 border border-glow/50 px-1.5 text-glow">Featured</span>}</p>
      <h3 className={`font-semibold leading-tight ${feature ? 'text-3xl sm:text-4xl' : 'text-2xl'}`}>{project.title}</h3>
      <p className="mt-2 text-sm text-glow">{project.category}</p>
      <p className="mt-3 max-w-[52ch] leading-relaxed text-mist">{project.summary}</p>
      <button className={`${outline} mt-5`} onClick={open} aria-label={`Open case study: ${project.title}`}>Open case study <Icon name="arrow" /></button>
    </div>
  </article>
}

function Toolkit({ openProject }: { openProject: (project: Exhibit, index: number) => void }) {
  const [clusterIndex, setClusterIndex] = useState(0)
  const [skillIndex, setSkillIndex] = useState(0)
  const cluster = clusters[clusterIndex]
  const [skill, level] = cluster.items[skillIndex]
  const [note, exhibit] = skillNotes[skill]
  return <div className="grid border border-line md:grid-cols-[.8fr_1.2fr]">
    <div role="group" aria-label="Skill clusters" className="relative isolate grid content-start gap-1 overflow-hidden border-b border-line bg-forest/70 p-3 sm:p-5 md:border-b-0 md:border-r">
      <Contours className="absolute inset-0 -z-10 size-full text-[#2b473d]" />
      {clusters.map((item, i) => <button key={item.title} onClick={() => { setClusterIndex(i); setSkillIndex(0) }} aria-pressed={i === clusterIndex} aria-controls="cluster-detail" className={`flex min-h-12 items-center gap-3 border px-3 text-left text-sm transition-colors ${i === clusterIndex ? 'border-mist/50 bg-deep text-glow' : 'border-transparent bg-forest/75 text-mist hover:bg-deep'}`}><span aria-hidden="true" className={`size-2 shrink-0 rotate-45 border ${i === clusterIndex ? 'bg-glow shadow-[0_0_12px_#b6d9ce]' : ''}`} /><span className="flex-1">{item.title}</span><Icon name="arrow" /></button>)}
      <NetworkObject selected={skillIndex} />
    </div>
    <div id="cluster-detail" className="min-w-0 p-4 sm:p-7">
      <p className={mono}>Cluster 0{clusterIndex + 1} / 05</p>
      <h3 className="mt-2 font-editorial text-3xl">{cluster.title}</h3>
      <div role="group" aria-label={`${cluster.title} skills`} className="mt-3 flex flex-wrap gap-x-3">
        {cluster.items.map(([name, itemLevel], i) => <button key={name} onClick={() => setSkillIndex(i)} aria-pressed={skillIndex === i} aria-controls="skill-insight" className={`min-h-11 border-b px-1 text-left text-sm transition-colors hover:text-soft ${skillIndex === i ? 'border-glow text-glow' : 'border-line text-mist'}`}>{name}{itemLevel === 2 && <span className="ml-2 border border-moss/60 px-1 font-mono text-xs uppercase tracking-wider text-moss">Learning</span>}</button>)}
      </div>
      <div id="skill-insight" className="relative mt-6 overflow-hidden border-l border-moss bg-forest/85 p-4 sm:p-5">
        <div aria-live="polite" aria-atomic="true"><p className={mono}>Current level / {levels[level]}</p><h4 className="mt-2 font-editorial text-2xl text-glow">{skill}{level === 2 && <span className="ml-3 inline-block border border-moss/60 px-2 py-0.5 align-middle font-mono text-xs uppercase tracking-wider text-moss">Currently learning</span>}</h4><p className="mt-2 text-sm leading-relaxed text-mist">{note}</p></div>
        {exhibit !== undefined && <div className="mt-4 border-t border-line pt-3"><p className={mono}>Evidence in this portfolio</p><button onClick={() => openProject(exhibits[exhibit], exhibit)} className={`${outline} mt-3 text-left`}>Explore related exhibit: {exhibits[exhibit].title} <Icon name="arrow" /></button></div>}
      </div>
    </div>
  </div>
}

function ImageTabs({ items }: { items: [file: string, label: string][] }) {
  const [tab, setTab] = useState(0)
  const id = useId()
  const move = (event: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const next = event.key === 'ArrowRight' ? (i + 1) % items.length : event.key === 'ArrowLeft' ? (i - 1 + items.length) % items.length : -1
    if (next < 0) return
    event.preventDefault()
    setTab(next)
    document.getElementById(`${id}-tab-${next}`)?.focus()
  }
  return <div>
    <div role="tablist" aria-label="Project visuals" className="flex flex-wrap gap-2">{items.map(([, label], i) => <button key={label} id={`${id}-tab-${i}`} role="tab" type="button" aria-selected={tab === i} aria-controls={`${id}-panel`} tabIndex={tab === i ? 0 : -1} onKeyDown={(e) => move(e, i)} onClick={() => setTab(i)} className={`min-h-11 border px-3 text-sm transition-colors ${tab === i ? 'border-glow bg-deep text-glow' : 'border-line text-mist hover:bg-deep'}`}>{label}</button>)}</div>
    <figure id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${tab}`} className="mt-3 min-w-0">
      <Asset key={items[tab][0]} file={items[tab][0]} alt={items[tab][1]} className="mx-auto max-h-[70vh] w-full border border-line bg-[#111b17] object-contain" />
      <figcaption className="mt-2 font-mono text-sm text-mist">Original project visual: {items[tab][1]}</figcaption>
    </figure>
  </div>
}

function QueryLab({ query }: { query: string }) {
  const [ran, setRan] = useState(false)
  const [copied, setCopied] = useState(false)
  const groups = new Map<number, { count: number; max: number }>()
  for (const [auction, , amount] of sampleBids) {
    const g = groups.get(auction) ?? { count: 0, max: 0 }
    groups.set(auction, { count: g.count + 1, max: Math.max(g.max, amount) })
  }
  const rows = [...groups.entries()].sort((a, b) => a[0] - b[0])
  const copy = async () => {
    try { await navigator.clipboard.writeText(query); setCopied(true); window.setTimeout(() => setCopied(false), 1800) } catch { /* Clipboard unavailable. */ }
  }
  const cell = 'border border-line px-3 py-2 text-left text-sm'
  return <section aria-labelledby="query-lab-title">
    <h3 id="query-lab-title" className={mono}>Try the query / From the repository</h3>
    <div className="mt-2 flex items-center justify-between gap-3 border border-b-0 border-line bg-forest px-4 py-1"><span className="font-mono text-sm text-mist">SQL Server · GROUP BY</span>
      <button type="button" onClick={copy} className="inline-flex min-h-11 items-center gap-2 px-2 text-sm text-glow hover:text-soft"><Icon name={copied ? 'check' : 'copy'} size={15} />{copied ? 'Copied' : 'Copy SQL'}</button></div>
    <pre tabIndex={0} className="overflow-x-auto border border-line bg-forest p-4 font-mono text-sm text-glow"><code>{query}</code></pre>
    <div className="mt-4 border border-stone/60 bg-[#251f1b]/60 p-4">
      <p className="font-mono text-sm font-semibold uppercase tracking-[.1em] text-stone">Illustrative sample data — not real project records</p>
      <p className="mt-1 text-sm text-mist">These 9 made-up rows exist only to show how the query works. They run in your browser, not on a live database.</p>
      <div className="mt-3 overflow-x-auto"><table className="w-full border-collapse text-mist"><caption className="sr-only">Illustrative sample bids</caption>
        <thead><tr><th scope="col" className={cell}>AuctionID</th><th scope="col" className={cell}>Bidder</th><th scope="col" className={cell}>BidAmount</th></tr></thead>
        <tbody>{sampleBids.map(([a, b, amount], i) => <tr key={i}><td className={cell}>{a}</td><td className={cell}>{b}</td><td className={cell}>{amount}</td></tr>)}</tbody></table></div>
      <button type="button" onClick={() => setRan((v) => !v)} aria-expanded={ran} aria-controls="query-result" className={`${ran ? outline : solid} mt-4`}>{ran ? 'Hide result' : 'Run on sample data'} <Icon name="play" size={14} /></button>
      <div id="query-result" aria-live="polite">{ran && <div className="mt-4 overflow-x-auto"><table className="w-full border-collapse text-soft"><caption className="mb-2 text-left font-mono text-sm text-mist">Result on the sample data above</caption>
        <thead><tr><th scope="col" className={cell}>AuctionID</th><th scope="col" className={cell}>NumberOfBids</th><th scope="col" className={cell}>HighestBid</th></tr></thead>
        <tbody>{rows.map(([a, g]) => <tr key={a}><td className={cell}>{a}</td><td className={cell}>{g.count}</td><td className={cell}>{g.max}</td></tr>)}</tbody></table>
        <p className="mt-3 text-sm leading-relaxed text-mist">GROUP BY collapses all bids of one auction into a single row, COUNT(*) counts them, and MAX(BidAmount) keeps the highest one.</p></div>}</div>
    </div>
  </section>
}

function RecruiterView({ onProject }: { onProject: (project: Exhibit, index: number) => void }) {
  const allSkills = clusters.flatMap((c) => c.items)
  const byLevel = levels.map((label, level) => [label, allSkills.filter(([, l]) => l === level).map(([name]) => name)] as const)
  const education = journey[0]
  return <div className="space-y-7">
    <div><p className="font-editorial text-2xl italic text-glow">{identityStatement}</p><p className="mt-2 text-mist">{openTo}</p></div>
    <div><h3 className={mono}>Education</h3><p className="mt-2 font-semibold">{education.title}</p><p className="text-mist">{education.detail}</p>{education.notes && <p className="mt-1 text-sm text-mist">{education.notes}</p>}</div>
    <div><h3 className={mono}>Skills by level</h3><dl className="mt-3 grid gap-4 sm:grid-cols-3">{byLevel.map(([label, names]) => <div key={label} className="border-t border-line pt-3"><dt className="text-sm font-semibold text-soft">{label}</dt><dd className="mt-1 text-sm leading-relaxed text-mist">{names.join(' · ')}</dd></div>)}</dl></div>
    <div><h3 className={mono}>Featured projects</h3><ul className="mt-3 grid gap-3 sm:grid-cols-2">{featuredExhibits.map((i) => {
      const project = exhibits[i]
      return <li key={project.title} className="flex flex-col border border-line p-4">
        <p className="font-mono text-xs uppercase tracking-wider text-stone">{project.tag}</p><p className="mt-1 font-semibold">{project.title}</p><p className="mt-1 flex-1 text-sm text-mist">{project.category}</p>
        <div className="mt-3 flex flex-wrap gap-x-4"><button type="button" onClick={() => onProject(project, i)} className="inline-flex min-h-11 items-center gap-2 text-sm text-glow underline-offset-4 hover:underline">Case study <Icon name="arrow" size={14} /></button>
          {project.links?.map(([name, href]) => <a key={href} href={href} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm text-glow underline-offset-4 hover:underline">{name} <Icon name="diagonal" size={14} /></a>)}</div></li>
    })}</ul></div>
    <div><h3 className={mono}>Contact</h3><div className="mt-3 flex flex-wrap gap-3">{contacts.map(([label, href], i) => <a key={label} href={href} className={i === 0 ? solid : outline} {...(i ? { target: '_blank', rel: 'noreferrer' } : {})}>{label} <Icon name="diagonal" /></a>)}
      {cvUrl && <a href={cvUrl} download className={outline}>Download CV <Icon name="down" /></a>}</div></div>
  </div>
}

type Detail = { type: 'project'; project: Exhibit; index: number } | { type: 'credential'; entry: Credential } | { type: 'scene' } | { type: 'recruiter' }

function Overlay({ detail, onDismiss, onProject }: { detail: Detail | null; onDismiss: () => void; onProject: (project: Exhibit, index: number) => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const dismiss = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const node = dialog.current
    if (detail && node && !node.open) {
      const trigger = document.activeElement as HTMLElement | null
      node.showModal()
      dismiss.current?.focus()
      return () => {
        if (node.open) node.close()
        trigger?.focus({ preventScroll: true })
      }
    }
  }, [detail])
  const title = detail?.type === 'project' ? detail.project.title : detail?.type === 'credential' ? detail.entry.title : detail?.type === 'recruiter' ? 'Recruiter View' : 'The Origin Gate'
  return <dialog ref={dialog} aria-labelledby="detail-title" onCancel={(event) => { event.preventDefault(); onDismiss() }} className="m-auto max-h-[88dvh] w-[min(92%,48rem)] overflow-y-auto border border-teal bg-[#14251e] p-0 text-soft shadow-2xl open:animate-arrive">
    {detail && <>
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-[#14251e] px-5 sm:px-8">
        <span className={mono}>{detail.type === 'project' ? detail.project.tag : detail.type === 'credential' ? archiveGroups[detail.entry.group] : detail.type === 'recruiter' ? 'Quick summary' : 'Environment / 00'}</span>
        <button ref={dismiss} onClick={onDismiss} aria-label="Close details" className="grid size-11 shrink-0 place-items-center text-glow hover:bg-deep"><Icon name="close" size={22} /></button>
      </div>
      <div className="space-y-5 p-5 sm:p-8">
        <h2 id="detail-title" className="font-editorial text-4xl leading-tight sm:text-5xl">{title}</h2>
        {detail.type === 'project' && <>
          <p className="text-glow">{detail.project.category}</p>
          <div><h3 className={mono}>Overview</h3><p className="mt-2 text-mist">{detail.project.summary}</p></div>
          {detail.project.gallery ? <ImageTabs items={detail.project.gallery} /> : <ProjectVisual project={detail.project} index={detail.index} />}
          {(detail.project.role || detail.project.contribution) && <dl className="grid gap-x-7 gap-y-5 sm:grid-cols-2">{detail.project.role && <div className="border-t border-line pt-3"><dt className={mono}>My role</dt><dd className="mt-2 leading-relaxed text-mist">{detail.project.role}</dd></div>}{detail.project.contribution && <div className="border-t border-line pt-3"><dt className={mono}>My contribution</dt><dd className="mt-2 leading-relaxed text-mist">{detail.project.contribution}</dd></div>}</dl>}
          <dl className="grid gap-x-7 gap-y-5 sm:grid-cols-2">{([
            ['Challenge', 'challenge'], ['Thinking', 'thinking'], ['Approach & process', 'process'], ['Outcome / experiment', 'experiment'], ['Key learning', 'takeaway'],
          ] as const).map(([label, key]) => <div key={key} className="border-t border-line pt-3"><dt className={mono}>{label}</dt><dd className="mt-2 leading-relaxed text-mist">{detail.project.caseNotes[key]}</dd></div>)}</dl>
          <h3 className={mono}>Tools, methods &amp; project scope</h3>
          <ul className="grid gap-x-8 gap-y-1 pl-5 text-mist sm:grid-cols-2">{detail.project.facts.map((fact) => <li className="list-disc" key={fact}>{fact}</li>)}</ul>
          {detail.project.query && <QueryLab query={detail.project.query} />}
          {detail.project.evidence && !detail.project.gallery && <section><h3 className={`${mono} mb-3`}>Supporting visuals</h3><div className="grid gap-4 sm:grid-cols-2">{detail.project.evidence.map(([file, label]) => <figure key={file} className="min-w-0"><Asset file={file} alt={label} className="aspect-[1.5] w-full border border-line bg-forest object-contain" /><figcaption className="mt-2 text-sm text-mist">{label}</figcaption></figure>)}</div></section>}
          {detail.project.links && <div className="flex flex-wrap gap-3">{detail.project.links.map(([name, href]) => <a className={outline} key={href} href={href} target="_blank" rel="noreferrer">{name} <Icon name="diagonal" /></a>)}</div>}
        </>}
        {detail.type === 'credential' && <>
          <p className="text-glow">{detail.entry.provider}{detail.entry.date && ` · ${detail.entry.date}`}</p>
          {detail.entry.image ? <Asset file={detail.entry.image} alt={`Original document for ${detail.entry.title}`} className="max-h-[60dvh] w-full border border-line bg-forest object-contain" /> : <p className="border border-line px-4 py-5 text-mist">An original document image wasn’t included in the portfolio archive.</p>}
          {detail.entry.url && <a className={outline} href={detail.entry.url} target="_blank" rel="noreferrer">Verify credential <Icon name="diagonal" /></a>}
        </>}
        {detail.type === 'recruiter' && <RecruiterView onProject={onProject} />}
        {detail.type === 'scene' && <>
          <Asset file="gateway.webp" alt="An ancient forest surrounding a stone and bio-metal gateway" className="w-full border border-line" />
          <p className="leading-relaxed text-mist">Living stone, liquid glass and bio-metal come together at the entrance. Follow the illuminated roots: they become the Network, connecting the ideas, exhibits and milestones deeper in the frontier.</p>
        </>}
      </div>
    </>}
  </dialog>
}

function session<T,>(key: string, fallback: T): T {
  try { const value = sessionStorage.getItem(key); return value ? JSON.parse(value) as T : fallback } catch { return fallback }
}

function store(key: string, value: unknown) {
  try { sessionStorage.setItem(key, JSON.stringify(value)) } catch { /* Works without storage. */ }
}

export default function App() {
  const [active, setActive] = useState('beginning')
  const [visited, setVisited] = useState<string[]>(() => session('frontier-visited', []))
  const [intro, setIntro] = useState(() => !session('frontier-intro', false) && !matchMedia('(prefers-reduced-motion: reduce)').matches && !location.hash)
  const [heroFailed, setHeroFailed] = useState(false)
  const [detail, setDetail] = useState<Detail | null>(null)
  const [archiveGroup, setArchiveGroup] = useState(0)
  const hero = useRef<HTMLElement>(null)
  const reveal = useRef<HTMLDivElement>(null)
  const reduced = useRef(matchMedia('(prefers-reduced-motion: reduce)'))
  const nextNumber = active === 'beginning' ? '00' : `0${places.findIndex((p) => p.id === active) + 1}`

  function visit(id: string) {
    if (id === 'beginning') return
    setVisited((previous) => previous.includes(id) ? previous : [...previous, id])
  }

  useEffect(() => { store('frontier-visited', visited) }, [visited])
  useEffect(() => {
    if (!intro) return
    store('frontier-intro', true)
    const end = window.setTimeout(() => setIntro(false), 3200)
    return () => clearTimeout(end)
  }, [intro])

  useEffect(() => {
    const locations = Array.from(document.querySelectorAll<HTMLElement>('[data-location]'))
    let frame = 0
    let current = ''
    let pending = 0
    const update = () => {
      frame = 0
      const readLine = Math.min(290, window.innerHeight * .35)
      let near = 'beginning'
      for (const node of locations) if (node.getBoundingClientRect().top <= readLine) near = node.id
      if (window.scrollY > 0 && Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 2) near = 'connect'
      if (near !== current) {
        current = near
        setActive(near)
        clearTimeout(pending)
        pending = window.setTimeout(() => visit(near), 360)
      }
      if (hero.current && hero.current.getBoundingClientRect().bottom > 0) hero.current.style.setProperty('--camera-y', reduced.current.matches ? '0px' : `${Math.min(window.scrollY * .13, 75)}px`)
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    reduced.current.addEventListener('change', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      reduced.current.removeEventListener('change', schedule)
      cancelAnimationFrame(frame)
      clearTimeout(pending)
    }
  }, [])

  useEffect(() => {
    if (!('IntersectionObserver' in window) || reduced.current.matches) return
    const sections = reveal.current?.querySelectorAll('section[data-location] h2')
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('motion-safe:animate-arrive'); observer.unobserve(entry.target) }
    }), { threshold: .25 })
    sections?.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  function light(event: PointerEvent<HTMLElement>) {
    if (reduced.current.matches || event.pointerType === 'touch') return
    const box = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - box.left) / box.width
    const y = (event.clientY - box.top) / box.height
    event.currentTarget.style.setProperty('--light-x', `${x * 100}%`)
    event.currentTarget.style.setProperty('--light-y', `${y * 100}%`)
    event.currentTarget.style.setProperty('--drift-x', `${(x - .5) * -18}px`)
    event.currentTarget.style.setProperty('--drift-y', `${(y - .5) * -12}px`)
  }

  function resetLight(event: PointerEvent<HTMLElement>) {
    for (const name of ['--light-x', '--light-y', '--drift-x', '--drift-y']) event.currentTarget.style.removeProperty(name)
  }

  const openProject = (project: Exhibit, index: number) => setDetail({ type: 'project', project, index })
  const visibleRecords = archive.filter((entry) => entry.group === archiveGroup)
  const archivePreview = visibleRecords.find((entry) => entry.image)

  return <>
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-glow focus:p-3 focus:text-forest">Skip to content</a>
    <header className="fixed inset-x-0 top-0 z-30 border-b border-line/70 bg-forest/90 backdrop-blur-xl">
      <nav aria-label="Main navigation" className="mx-auto flex h-[68px] max-w-[1770px] items-center justify-between gap-2 px-4 sm:h-[74px] sm:gap-5 sm:px-8">
        <a href="#beginning" aria-label="The Living Frontier — The Beginning" className="flex min-h-11 items-center gap-2.5"><Mark /><span className="text-[13px] font-bold leading-[1.15] tracking-[.13em] sm:text-[14px]">THE LIVING<br />FRONTIER<span className="text-glow">.</span></span></a>
        <div className="hidden items-center gap-[clamp(.65rem,1.7vw,1.9rem)] lg:flex">{places.slice(0, 6).map((p) => <a key={p.id} href={`#${p.id}`} aria-current={active === p.id ? 'location' : undefined} onClick={() => visit(p.id)} className={`inline-flex min-h-11 items-center border-b text-sm whitespace-nowrap transition-colors hover:text-soft ${active === p.id ? 'border-glow text-glow' : 'border-transparent text-mist'}`}>{p.name}</a>)}</div>
        <div className="flex items-center gap-1 sm:gap-3">
          <button type="button" onClick={() => setDetail({ type: 'recruiter' })} aria-label="Open recruiter view" className="inline-flex min-h-11 items-center gap-2 px-2 text-sm whitespace-nowrap text-glow hover:text-soft"><Icon name="user" /><span className="hidden xl:inline">Recruiter view</span></button>
          <a href="#discovery" className="inline-flex min-h-11 items-center gap-2 px-2 text-sm whitespace-nowrap text-glow hover:text-soft"><Icon name="map" /><span className="hidden sm:inline">Discovery</span> Map</a>
          <a href="#connect" onClick={() => visit('connect')} aria-current={active === 'connect' ? 'location' : undefined} className={`${active === 'connect' ? solid : outline} px-2.5 sm:px-4`}>Connect <Icon name="diagonal" size={14} /></a>
        </div>
      </nav>
    </header>

    <main id="main" tabIndex={-1} className="pt-[80px] sm:pt-[89px]">
      <div className="mx-auto max-w-[1770px] px-3 sm:px-7">
        <section id="beginning" data-location tabIndex={-1} ref={hero} onPointerMove={light} onPointerLeave={resetLight} aria-labelledby="gateway-title" className="group relative isolate flex min-h-[690px] flex-col justify-end overflow-hidden border border-line bg-[#0c1612] sm:min-h-[620px] sm:justify-center lg:min-h-[min(660px,calc(100svh-150px))]">
          <div className={`pointer-events-none absolute inset-0 -z-20 motion-safe:sm:-inset-x-3 motion-safe:sm:-inset-y-[85px] motion-safe:sm:translate-x-[var(--drift-x,0px)] motion-safe:sm:translate-y-[calc(var(--camera-y,0px)+var(--drift-y,0px))] motion-safe:sm:transition-[translate] motion-safe:sm:duration-500 ${intro ? 'motion-safe:animate-gateway' : ''}`}>
            {!heroFailed && <img src={`${assets}gateway.webp`} alt="" fetchPriority="high" onError={() => setHeroFailed(true)} className="gateway-art absolute inset-0 h-[60%] w-full object-cover object-[70%_center] sm:size-full sm:object-[center_47%]" />}
            {heroFailed && <div className="absolute inset-0 bg-deep"><Contours className="size-full text-teal" /></div>}
          </div>
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(0deg,#0a1511_3%,#0a1511_31%,#0a1511e8_44%,transparent_78%)] sm:bg-[linear-gradient(90deg,#0a1511ee_0%,#0a1511be_30%,#0a151153_51%,transparent_73%),linear-gradient(0deg,#0a1511c9,transparent_28%)]" />
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_72%_42%,#b6d9ce12,transparent_42%),radial-gradient(ellipse_at_18%_18%,#426c6722,transparent_35%)]" />
          <div className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-700 group-hover:opacity-100 motion-reduce:hidden" style={{ background: 'radial-gradient(ellipse 23% 29% at var(--light-x,72%) var(--light-y,42%), #ccebd131, transparent 100%)' }} />
          <svg aria-hidden="true" viewBox="0 0 420 160" className={`pointer-events-none absolute bottom-10 right-1 w-[62%] text-glow transition-[opacity,translate] duration-500 sm:bottom-6 sm:right-[8%] sm:w-[37%] motion-safe:sm:translate-x-[calc(var(--drift-x,0px)*-.7)] ${intro ? 'opacity-80' : 'opacity-30 group-hover:opacity-75'}`} fill="none">
            <path d="M0 141q60-48 126-53t83-35 121-42m-204 77q22 2 35 32t62 24m-22-85q50-9 75 10t59 5m-94-38q7-13 60-33" stroke="currentColor" />
            {intro && <path d="M0 141q60-48 126-53t83-35 121-42" pathLength="1" strokeWidth="2" stroke="currentColor" className="motion-safe:animate-trace" />}
            <circle cx="126" cy="88" r="2.6" fill="currentColor" /><circle cx="201" cy="59" r="2.6" fill="currentColor" /><circle cx="330" cy="11" r="2.6" fill="currentColor" />
          </svg>
          <div className="pointer-events-none absolute inset-3 border border-glow/10 before:absolute before:left-0 before:top-0 before:size-3 before:border-l before:border-t before:border-glow/60 after:absolute after:bottom-0 after:right-0 after:size-3 after:border-b after:border-r after:border-glow/60" />
          <div className="pointer-events-none absolute right-[8%] top-[12%] hidden h-48 w-48 rounded-full border border-glow/10 shadow-[0_0_70px_#b6d9ce0a] sm:block" />
          {intro && <button onClick={() => { setIntro(false); hero.current?.focus({ preventScroll: true }) }} className={`${outline} absolute right-5 top-5 z-10`}>Skip intro <Icon name="arrow" size={14} /></button>}
          <div className={`relative mx-5 mb-[70px] mt-[205px] max-w-[615px] sm:mb-14 sm:ml-[6%] sm:mt-8 ${intro ? 'motion-safe:animate-intro-copy' : ''}`}>
            <p className={`${mono} mb-3 flex items-center gap-3 !text-glow`}><span className="size-1.5 rotate-45 bg-glow shadow-[0_0_12px_#b6d9ce]"/> The Living Frontier</p>
            <p className="mb-5 text-sm text-mist sm:text-base">A Personal Universe of Ideas, Intelligence &amp; Creation.</p>
            <h1 id="gateway-title" className="font-sans text-[clamp(2.6rem,5.3vw,5.45rem)] font-semibold leading-[.98] tracking-[-.065em] text-soft">
              Exploring<br />possibilities.<br /><em className="font-editorial font-normal tracking-[-.035em] text-glow">Building what<br />comes next.</em>
            </h1>
            <p className="mt-5 max-w-[46ch] text-[15px] leading-[1.55] text-soft sm:mt-6 sm:text-base">I'm Ismail — a Computer Science &amp; AI student interested in the intersection of artificial intelligence, business, and innovation, and in turning ideas into meaningful opportunities.</p>
            <p className="mt-4 font-mono text-sm uppercase tracking-[.08em] text-glow">Computer Science &amp; AI Student<br />Helwan University | Egypt</p>
            <p className="mt-3 flex max-w-[46ch] items-start gap-2 text-sm leading-snug text-mist"><span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 rotate-45 bg-glow shadow-[0_0_8px_#b6d9ce]" />{openTo}</p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:mt-7 sm:gap-3">
              <a href="#workshop" onClick={() => { setIntro(false); visit('workshop') }} className={solid}>Explore My Work <Icon name="diagonal" /></a>
              <a href="#journey" onClick={() => { setIntro(false); visit('journey') }} className={outline}>Discover My Journey <Icon name="arrow" /></a>
            </div>
          </div>
          <div className="absolute inset-x-5 bottom-3 flex items-center justify-between gap-2 sm:inset-x-7 sm:bottom-4">
            <span className="hidden font-mono text-xs uppercase tracking-widest text-glow lg:inline">Cairo, Egypt</span>
            <a href="#discovery" className="inline-flex min-h-11 items-center gap-2 font-mono text-xs uppercase tracking-widest text-glow hover:text-soft lg:absolute lg:left-1/2 lg:-translate-x-1/2"><span className="grid size-7 place-items-center rounded-full border border-mist/55"><Icon name="down" size={13} /></span><span>Scroll to explore</span></a>
            <button onClick={() => setDetail({ type: 'scene' })} className="ml-auto flex min-h-11 items-center gap-2 text-right font-mono text-xs uppercase leading-[1.4] tracking-wider text-soft hover:text-glow" aria-label="Scene 00: About the Origin Gate"><span>Scene 00<br />The Origin Gate</span><span className="grid size-11 place-items-center border border-mist/45 bg-forest/80"><Icon name="plus" size={16} /></span></button>
          </div>
        </section>
        <div className="flex min-h-12 flex-wrap items-center justify-between gap-x-3 border-b border-line px-1 sm:px-3">
          <p className="flex min-h-11 items-center gap-2.5 font-mono text-xs uppercase tracking-widest text-mist"><span className="size-1.5 rounded-full bg-glow shadow-[0_0_9px_#b6d9ce] motion-safe:animate-signal" /> Environment online <span className="hidden text-stone sm:inline"> / Location {nextNumber}</span></p>
          <button disabled={intro} onClick={() => { if (!reduced.current.matches) setIntro(true); hero.current?.scrollIntoView() }} className="flex min-h-11 items-center gap-1.5 px-1 text-sm text-mist hover:text-soft disabled:cursor-default"><Icon name="play" size={15} /><span className="motion-reduce:hidden">Replay intro</span><span className="hidden motion-reduce:inline">Return to the gate</span></button>
        </div>
      </div>

      <Discovery active={active} visited={visited} onVisit={visit} />

      <div ref={reveal}>
        <Section index={0} title="The Mind Behind the Exploration" className="bg-[#12221c]">
          <div className="grid items-start gap-8 md:grid-cols-[1.25fr_.75fr] lg:gap-20">
            <div className="max-w-[65ch] space-y-4 text-lg leading-relaxed text-mist">
              <p>I'm a Computer Science &amp; AI student with a strong interest in Artificial Intelligence, Business, and Innovation.</p>
              <p>I'm fascinated by how emerging technologies can transform industries, solve real-world problems, and create new business opportunities.</p>
              <p>My interests span Business Development, AI Business Strategy, Marketing &amp; Growth, Entrepreneurship, and Innovation Management.</p>
              <p>I enjoy understanding problems, exploring market opportunities, connecting ideas, and thinking about how technology can translate into meaningful business value.</p>
              <p>I'm continuously learning, experimenting, and exploring where AI and business can create what's next.</p>
              <blockquote className="mt-7 border-l border-moss pl-5 font-editorial text-3xl italic leading-snug text-glow">“I don't want to just learn how technology works. I want to explore what we can create with it.”</blockquote>
            </div>
            <figure className="relative max-w-sm border border-line bg-deep/40 p-3">
              <Asset file="portrait.jpeg" alt="Portrait of Ismail Salah" className="block h-auto w-full" />
              <figcaption className="border-t border-line px-2 py-4"><p className="font-semibold">Ismail Salah</p><p className="mt-1 text-sm text-mist">Computer Science &amp; AI Student | AI, Business &amp; Innovation Enthusiast</p><p className="mt-2 text-sm text-mist">Helwan University, Egypt · Expected graduation: 2028</p></figcaption>
            </figure>
          </div>
          <div className="relative mt-10 overflow-hidden border border-line bg-[#14271f] p-5 sm:p-7">
            <Contours className="pointer-events-none absolute inset-0 -z-0 size-full text-[#2b473d] opacity-70" />
            <div className="relative">
              <p className={mono}>Professional lens / Where I want to create value</p>
              <h3 className="mt-2 max-w-2xl font-editorial text-3xl leading-tight text-glow sm:text-4xl">Where technology meets business.</h3>
              <div className="mt-6 grid gap-5 md:grid-cols-3">
                {[
                  ['Understand', 'Explore real problems, people, industries and opportunities.'],
                  ['Connect', 'Bring together AI capabilities, business needs and clear strategy.'],
                  ['Create', 'Turn promising ideas into experiments, products and meaningful value.'],
                ].map(([title, copy], i) => <div key={title} className="border-t border-moss/70 pt-3"><p className={`${mono} text-glow`}>0{i + 1} / {title}</p><p className="mt-2 max-w-[34ch] text-sm leading-relaxed text-mist">{copy}</p></div>)}
              </div>
            </div>
          </div>
          <InsightNetwork id="mind-network" label="Personal interests / 10 connections" entries={mindInterests} />
        </Section>

        <Section index={1} title="Ideas become experiments.">
          <p className="mb-7 max-w-[62ch] text-lg leading-relaxed text-mist">A workshop of academic projects, prototypes and independent experiments at the intersection of technology and business.</p>
          <div className="mb-10 grid gap-px border border-line bg-line sm:grid-cols-3">
            <div className="bg-[#13231d] p-4 sm:p-5"><p className={mono}>01 / Academic</p><p className="mt-2 text-sm text-soft">Coursework and structured technical projects.</p></div>
            <div className="bg-[#13231d] p-4 sm:p-5"><p className={mono}>02 / Experiments</p><p className="mt-2 text-sm text-soft">Independent learning, prototypes and practical exploration.</p></div>
            <div className="bg-[#13231d] p-4 sm:p-5"><p className={mono}>03 / Business thinking</p><p className="mt-2 text-sm text-soft">Concepts, frameworks and early-stage opportunity exploration.</p></div>
          </div>
          <p className={`${mono} mb-3`}>Main exhibition / 05 exhibits</p>
          {exhibits.slice(0, 3).map((project, index) => <ExhibitView key={project.title} project={project} index={index} feature open={() => openProject(project, index)} />)}
          <div className="grid items-start gap-x-8 sm:grid-cols-[1.15fr_.85fr]">{exhibits.slice(3, 5).map((project, i) => <ExhibitView key={project.title} project={project} index={i + 3} open={() => openProject(project, i + 3)} />)}</div>
          <p className={`${mono} mb-3 mt-12`}>Supporting exhibition / 05 exhibits</p>
          <ExhibitView project={exhibits[5]} index={5} feature open={() => openProject(exhibits[5], 5)} />
          <div className="grid items-start gap-x-8 sm:grid-cols-[.85fr_1.15fr]">{exhibits.slice(6).map((project, i) => <ExhibitView key={project.title} project={project} index={i + 6} open={() => openProject(project, i + 6)} />)}</div>
          <div className="relative isolate mt-10 overflow-hidden border border-line bg-deep/35 p-5 sm:p-8">
            <Contours className="absolute inset-0 -z-10 size-full text-[#2b473d]" />
            <p className={`${mono} mb-2`}>Independent business exploration / Not launched</p>
            <h3 className="font-editorial text-3xl sm:text-4xl">{businessIdea.title}</h3><p className="mt-3 max-w-[62ch] text-mist">{businessIdea.summary}</p>
            <button className={`${outline} mt-5`} onClick={() => openProject(businessIdea, 10)}>View concept <Icon name="arrow" /></button>
          </div>
        </Section>

        <Section index={2} title="The tools behind the thinking." className="bg-[#13231d]">
          <p className="mb-8 max-w-2xl text-lg text-mist">Five connected branches of a growing toolkit. Explore how technical foundations meet business and strategy.</p>
          <Toolkit openProject={openProject} />
        </Section>

        <Section index={3} title="Every experience shapes the next.">
          <div className="grid items-start gap-8 md:grid-cols-[minmax(0,1.35fr)_minmax(16rem,.65fr)] lg:gap-12">
            <ol className="ml-2 border-l border-teal">{journey.map((item) => {
              const record = archive.find((entry) => entry.group > 0 && (entry.title === item.title || item.title.startsWith(`${entry.title} —`)))
              return <li key={item.title} className="group relative pb-8 pl-6 last:pb-0 sm:pl-9"><span className="absolute left-[-5px] top-1.5 size-2.5 rotate-45 border border-mist bg-deep transition-colors group-focus-within:bg-glow group-hover:bg-glow" /><p className={mono}>{item.type}</p><h3 className="mt-1 text-2xl font-semibold">{item.title}</h3><p className="mt-1 text-glow">{item.detail}</p>{item.notes && <p className="mt-2 text-mist">{item.notes}</p>}{record && <button className="flex min-h-11 items-center gap-2 text-sm text-glow underline-offset-4 hover:underline" aria-label={`Open archive record: ${item.title}`} onClick={() => setDetail({ type: 'credential', entry: record })}>Open archive record <Icon name="diagonal" size={14} /></button>}</li>
            })}</ol>
            <aside className="relative isolate overflow-hidden border border-line bg-[#14261e] p-5 sm:sticky sm:top-24 sm:p-6">
              <Contours className="pointer-events-none absolute inset-0 -z-10 size-full text-[#2b473d]" />
              <Mark /><p className={`${mono} mt-4`}>Learning in three dimensions</p>
              <div className="mt-5 space-y-4">
                <div className="border-t border-line pt-3"><p className="font-semibold text-soft">Academic foundation</p><p className="mt-1 text-sm text-mist">Computer Science &amp; AI at Helwan University.</p></div>
                <div className="border-t border-line pt-3"><p className="font-semibold text-soft">Structured development</p><p className="mt-1 text-sm text-mist">Programs in innovation, entrepreneurship, business development and cybersecurity.</p></div>
                <div className="border-t border-line pt-3"><p className="font-semibold text-soft">Community exposure</p><p className="mt-1 text-sm text-mist">Learning alongside technology communities through events and workshops.</p></div>
              </div>
              <a href="#achievements" onClick={() => visit('achievements')} className={`${outline} mt-6 w-full`}>Explore the field archive <Icon name="arrow" /></a>
            </aside>
          </div>
        </Section>

        <Section index={4} title="An archive of milestones." className="relative isolate overflow-hidden bg-[#14251e]">
          <Contours className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[60%] w-full text-[#2b473d]" />
          <p className="mb-6 max-w-xl text-lg text-mist">A record of what I’ve studied, where I’ve trained, and the communities I’ve learned alongside.</p>
          <div aria-label="Archive category" className="mb-6 flex flex-wrap gap-2">{archiveGroups.map((group, i) => <button key={group} aria-pressed={i === archiveGroup} aria-controls="archive-records" onClick={() => setArchiveGroup(i)} className={i === archiveGroup ? solid : outline}>{group}</button>)}</div>
          <div className="grid items-start gap-5 xl:grid-cols-[1fr_18rem]">
            <ul id="archive-records" className="min-w-0 border-t border-line bg-forest/80">{visibleRecords.map((entry, i) => <li key={entry.title} className="border-b border-line"><button onClick={() => setDetail({ type: 'credential', entry })} aria-label={`View record: ${entry.title}`} className="group grid min-h-20 w-full grid-cols-[1fr_auto] items-center gap-3 px-2 py-3 text-left transition-colors hover:bg-deep/85 sm:grid-cols-[55px_1fr_auto] sm:px-4">
              <span className={`${mono} hidden items-center gap-2 sm:inline-flex`}><span aria-hidden="true" className="size-1.5 rotate-45 border border-mist group-hover:bg-glow" />0{i + 1}</span><span><span className="block text-lg font-semibold text-soft">{entry.title}</span><span className="mt-1 block text-sm text-mist">{entry.provider}{entry.date && ` · ${entry.date}`}</span></span><span className="flex items-center gap-2 text-sm text-glow"><span className="hidden sm:inline">{entry.image ? 'View document' : 'View record'}</span><Icon name="diagonal" /></span>
            </button></li>)}</ul>
            {archivePreview?.image && <aside className="hidden border border-line bg-forest/85 p-4 xl:block"><p className={`${mono} mb-3`}>From the archive</p><Asset key={archivePreview.image} file={archivePreview.image} alt={`Original document preview for ${archivePreview.title}`} className="aspect-[1.45] w-full object-contain" /><p className="mt-3 text-sm text-mist">{archivePreview.title}</p></aside>}
          </div>
        </Section>

        <div className="relative isolate overflow-hidden">
          <Asset file="horizon.webp" alt="An open valley of mist and forest ridges" className="absolute inset-x-0 top-0 -z-20 h-[570px] w-full object-cover object-[65%_center]" />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,#101c18_12%,#101c18e8_47%,#101c1822),linear-gradient(90deg,#101c18f2,#101c18b8_47%,#101c1822)]" />
          <Section index={5} title="Beyond What I Know.">
            <div className="max-w-xl space-y-4 text-lg leading-relaxed text-soft"><p>My ambition is to work in Business Development within an AI company, understand how technology-driven businesses grow, and eventually build a startup of my own.</p><p>I'm currently exploring industries, understanding real-world problems, and looking for opportunities where AI and technology can create meaningful business value.</p></div>
            <div className="mt-9 grid gap-4 border-y border-line py-6 md:grid-cols-[.8fr_1.2fr] md:gap-10">
              <div><p className={mono}>Growth focus</p><h3 className="mt-2 font-editorial text-3xl text-glow">What I want to get better at.</h3></div>
              <ul className="grid gap-3 sm:grid-cols-2">
                {['Understanding customers and markets', 'Evaluating AI use cases for business', 'Turning assumptions into small experiments', 'Communicating ideas and value clearly'].map((item) => <li key={item} className="flex gap-3 text-sm leading-relaxed text-mist"><span className="mt-1.5 size-2 shrink-0 rotate-45 border border-moss" />{item}</li>)}
              </ul>
            </div>
            <InsightNetwork id="horizon-network" label="Future directions / 07 routes" entries={directions} horizon />
            <ol className="relative mt-10 grid gap-3 md:grid-cols-3">{[['Explore', 'Explore emerging technologies and business opportunities.'], ['Connect', 'Connect ideas, people, industries, and markets.'], ['Build', 'Build meaningful products, ventures, and solutions.']].map(([name, note], i) => <li key={name} className="border border-line bg-[#13251e]/90 p-5"><p className={`${mono} flex items-center gap-2`}>0{i + 1} <Icon name="arrow" /></p><h3 className="mt-2 font-editorial text-3xl">{name}</h3><p className="mt-2 text-mist">{note}</p></li>)}</ol>
          </Section>
        </div>

        <div className="relative isolate overflow-hidden bg-[#13241d]"><Contours className="pointer-events-none absolute inset-y-0 right-0 -z-10 h-full w-full text-[#29463b] md:w-2/3" />
          <Section index={6} title="Every meaningful idea begins with a connection.">
            <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_.9fr] lg:gap-16">
              <div>
                <p className="mb-6 max-w-lg text-lg leading-relaxed text-glow">Have an idea, an opportunity, or a challenge worth exploring? I’m interested in conversations around AI, business development, innovation and early-stage ideas.</p>
                <p className="mb-6 max-w-lg text-sm text-mist">{openTo}</p>
                <p className="text-xl font-semibold">Ismail Salah</p><p className="mt-1 text-mist">Computer Science &amp; AI Student — Helwan University</p>
                <a className="mt-3 inline-flex min-h-11 items-center text-sm text-glow underline underline-offset-4" href="mailto:as9818969@gmail.com">as9818969@gmail.com</a>
                <div className="mt-6 flex flex-wrap gap-3">{contacts.map(([label, href], i) => <a className={i === 0 ? solid : outline} key={label} href={href} target={i ? '_blank' : undefined} rel={i ? 'noreferrer' : undefined}>{i === 0 ? 'Start a Conversation' : label}<Icon name="diagonal" /></a>)}{cvUrl && <a className={outline} href={cvUrl} download>Download CV<Icon name="down" /></a>}</div>
              </div>
              <aside className="border border-line bg-forest/65 p-5 sm:p-7">
                <p className={mono}>Areas I’m interested in</p>
                <ul className="mt-4 divide-y divide-line">
                  {['AI business development', 'AI strategy and practical applications', 'Innovation and technology management', 'Marketing, growth and entrepreneurship'].map((item) => <li key={item} className="flex min-h-12 items-center justify-between gap-3 py-2 text-sm text-soft"><span>{item}</span><Icon name="diagonal" size={14} /></li>)}
                </ul>
              </aside>
            </div>
            <p className="mt-12 max-w-2xl font-editorial text-3xl italic text-glow">The frontier is never the end. It's where the next idea begins.</p>
          </Section>
        </div>
      </div>
    </main>
    <footer className="border-t border-line"><div className={`${wrap} flex min-h-20 flex-wrap items-center justify-between gap-2 py-3`}><p className="flex items-center gap-2 text-sm text-mist"><Mark size={24} /> The Living Frontier / Ismail Salah</p><a href="#beginning" className="inline-flex min-h-11 items-center gap-2 text-sm text-glow hover:underline">Return to the gate <Icon name="diagonal" /></a></div></footer>
    <Overlay detail={detail} onDismiss={() => setDetail(null)} onProject={openProject} />
  </>
}
