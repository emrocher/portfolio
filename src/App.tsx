import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronLeft, FileText, LayoutGrid, Lock, Mail, RotateCw } from 'lucide-react'
import { LIBELLE, MOI, PROJETS, type Categorie, type Projet } from './projets'

type Tab = 'tout' | Categorie
type View = { k: 'liste'; tab: Tab } | { k: 'apropos' } | { k: 'projet'; id: string }

const TABS: { id: Tab; label: string; slug: string }[] = [
  { id: 'tout', label: 'Tout', slug: '' }, { id: 'app', label: 'Applis', slug: 'applis' },
  { id: 'site', label: 'Sites', slug: 'sites' }, { id: 'jeu', label: 'Jeux', slug: 'jeux' },
]
const ease = [0.16, 1, 0.3, 1] as const

function adresse(v: View) {
  if (v.k === 'apropos') return 'emilie.portfolio/a-propos'
  if (v.k === 'liste') return `emilie.portfolio/${TABS.find((t) => t.id === v.tab)!.slug}`
  const p = PROJETS.find((x) => x.id === v.id)!
  return p.url ? new URL(p.url).host : `emilie.portfolio/${p.id}`
}

function GitHub({ size = 19 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" /></svg>
}

function Objets({ run }: { run: number }) {
  const front = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce), (hover: none)').matches) return
    let raf = 0, x = 0, y = 0
    const move = (e: PointerEvent) => {
      x = e.clientX / innerWidth - 0.5; y = e.clientY / innerHeight - 0.5
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => { front.current?.style.setProperty('--px', `${x * -26}px`); front.current?.style.setProperty('--py', `${y * -26}px`) })
    }
    addEventListener('pointermove', move, { passive: true })
    return () => { removeEventListener('pointermove', move); cancelAnimationFrame(raf) }
  }, [])
  const pop = (d: number) => ({ initial: { scale: 0.3, opacity: 0 }, animate: { scale: 1, opacity: 1 }, transition: { type: 'spring' as const, stiffness: 90, damping: 13, delay: d } })
  return (
    <>
      <div className="back" aria-hidden key={`b${run}`}>
        <motion.img src="/img/star.webp" alt="" className="o star" {...pop(0.05)} />
        <motion.img src="/img/ring.webp" alt="" className="o ring" {...pop(0.15)} />
        <motion.img src="/img/ball.webp" alt="" className="o ball" {...pop(0.25)} />
        <motion.img src="/img/pebble.webp" alt="" className="o pebble" {...pop(0.2)} />
      </div>
      <div className="front" aria-hidden ref={front} key={`f${run}`}>
        <motion.div className="o chrome" {...pop(0.5)}><img src="/img/chrome.webp" alt="" /></motion.div>
        <motion.div className="o blob" {...pop(0.6)}><img src="/img/blob.webp" alt="" /></motion.div>
      </div>
    </>
  )
}

function Tampon({ onClick }: { onClick: () => void }) {
  return (
    <button className="stamp" onClick={onClick} aria-label="À propos de moi">
      <svg viewBox="0 0 120 120" aria-hidden className="stampText">
        <defs><path id="cercle" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" /></defs>
        <text><textPath href="#cercle">EMILIE ROCHERIEUX · ÉCOLE 42 · PARIS ·</textPath></text>
      </svg>
      <span>42</span>
    </button>
  )
}

function Tuile({ p, i, onOpen }: { p: Projet; i: number; onOpen: () => void }) {
  return (
    <motion.button className="card" onClick={onOpen} aria-label={`${p.nom} : ${p.accroche}`} initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease, delay: 0.08 * i }} layout="position">
      <span className="shot"><img src={p.image} alt="" loading={i > 2 ? 'lazy' : 'eager'} /><em>{LIBELLE[p.categorie]}</em></span>
      <span className="cardFoot">
        <i>{String(i + 1).padStart(2, '0')}</i>
        <span><b>{p.nom}</b><small>{p.accroche}</small></span>
        <u><ArrowUpRight size={20} /></u>
      </span>
    </motion.button>
  )
}

function Liste({ tab, onTab, onOpen, onAbout }: { tab: Tab; onTab: (t: Tab) => void; onOpen: (id: string) => void; onAbout: () => void }) {
  const items = useMemo(() => PROJETS.filter((p) => tab === 'tout' || p.categorie === tab), [tab])
  const vides = (3 - ((PROJETS.length + 1) % 3)) % 3 // tuiles à combler pour finir la dernière rangée
  return (
    <>
      <header className="hello">
        <div>
          <p className="kicker">Sites, applis et jeux · {MOI.ville}</p>
          <h1>
            <span className="mask"><motion.span initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 1, ease, delay: 0.25 }}>{MOI.prenom}</motion.span></span>
            <motion.span className="script" initial={{ opacity: 0, rotate: -14, x: -18 }} animate={{ opacity: 1, rotate: -5, x: 0 }} transition={{ duration: 0.9, ease, delay: 0.7 }}>portfolio</motion.span>
          </h1>
          <p className="thanks">Merci de passer ! Voici ce que je construis.</p>
        </div>
        <div className="tools">
          <button className="counter" onClick={() => onTab('tout')} aria-label={`Voir les ${PROJETS.length} projets`}><span>Projets</span><b>{PROJETS.length}</b></button>
          <Tampon onClick={onAbout} />
          <div className="code" aria-hidden><i /><span>PORTFOLIO — 2026</span></div>
        </div>
      </header>
      <nav className="tabs" aria-label="Filtrer les projets">
        {TABS.map((t) => (
          <button key={t.id} onClick={() => onTab(t.id)} aria-current={t.id === tab ? 'page' : undefined} className={t.id === tab ? 'on' : ''}>
            {t.id === tab && <motion.span layoutId="tabon" className="tabon" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
            <span>{t.label}</span>
          </button>
        ))}
        <button onClick={onAbout}><span>À propos</span></button>
      </nav>
      <div className="grid">
        {items.map((p) => <Tuile key={p.id} p={p} i={PROJETS.indexOf(p)} onOpen={() => onOpen(p.id)} />)}
        {tab === 'tout' && <>
          {vides > 0 && <div className={`card soon ${vides === 2 ? 'wide' : ''}`}><p>La suite<br />arrive</p><ArrowUpRight size={92} strokeWidth={2.6} /><small>D’autres projets bientôt ici</small></div>}
          <a className="card hire" href={`mailto:${MOI.email}`}><small>Une idée, un site, une appli ?</small><p>On en<br />parle</p><Mail size={30} /></a>
        </>}
      </div>
      <p className="signe">Site conçu et développé par {MOI.nom}</p>
    </>
  )
}

function Fiche({ p, onGo }: { p: Projet; onGo: (id: string) => void }) {
  const i = PROJETS.indexOf(p), n = PROJETS.length
  return (
    <article className="fiche">
      {p.url ? (
        <motion.a href={p.url} target="_blank" rel="noreferrer" className="ficheShot" aria-label={`${p.bouton} (nouvel onglet)`} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, ease }}><img src={p.image} alt={`Aperçu de ${p.nom}`} /></motion.a>
      ) : (
        <motion.div className="ficheShot still" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, ease }}><img src={p.image} alt={`Aperçu de ${p.nom}`} /></motion.div>
      )}
      <motion.div className="ficheText" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease, delay: 0.1 }}>
        <span className="pill">{LIBELLE[p.categorie]}</span>
        <h2>{p.nom}</h2>
        <p className="lead">{p.texte}</p>
        <ul className="stack">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
        {p.url && <a className="cta" href={p.url} target="_blank" rel="noreferrer">{p.bouton}<ArrowUpRight size={22} /></a>}
        {p.statut && <p className="etat">{p.statut}</p>}
        {p.note && <p className="note">{p.note}</p>}
        <div className="pager">
          <button onClick={() => onGo(PROJETS[(i - 1 + n) % n].id)}><ArrowLeft size={16} />Précédent</button>
          <span>{i + 1} / {n}</span>
          <button onClick={() => onGo(PROJETS[(i + 1) % n].id)}>Suivant<ArrowRight size={16} /></button>
        </div>
      </motion.div>
    </article>
  )
}

function Apropos() {
  return (
    <section className="about">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }}>
        <p className="kicker">À propos</p>
        <h2>{MOI.nom}</h2>
        <p className="lead">{MOI.titre}</p>
        <div className="links">
          <a className="cta" href={`mailto:${MOI.email}`}><Mail size={19} />M’écrire</a>
          <a className="ghost" href={MOI.github} target="_blank" rel="noreferrer"><GitHub />GitHub</a>
          <a className="ghost" href={MOI.cv} target="_blank" rel="noreferrer"><FileText size={19} />CV</a>
        </div>
      </motion.div>
      <motion.div className="aboutCols" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease, delay: 0.12 }}>
        <div className="box yellow"><h3>Parcours</h3><dl>{MOI.parcours.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl></div>
        <div className="box"><h3>Outils</h3><ul className="stack">{MOI.stack.map((s) => <li key={s}>{s}</li>)}</ul><h3 className="second">Langues</h3><p>{MOI.langues}</p></div>
      </motion.div>
    </section>
  )
}

function Lien({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return <a className="sq" href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" aria-label={label} title={label}>{children}</a>
}

export default function App() {
  const [nav, setNav] = useState<{ stack: View[]; i: number }>({ stack: [{ k: 'liste', tab: 'tout' }], i: 0 })
  const [run, setRun] = useState(0)
  const [ferme, setFerme] = useState(false)
  const scroller = useRef<HTMLElement>(null)
  const view = nav.stack[nav.i]
  const go = (v: View) => setNav((n) => ({ stack: [...n.stack.slice(0, n.i + 1), v], i: n.i + 1 }))
  const pas = (d: number) => setNav((n) => ({ ...n, i: Math.min(n.stack.length - 1, Math.max(0, n.i + d)) }))
  const projet = view.k === 'projet' ? PROJETS.find((p) => p.id === view.id)! : null
  const cle = view.k === 'projet' ? view.id : view.k

  useEffect(() => { scroller.current?.scrollTo({ top: 0 }) }, [cle, run])
  useEffect(() => { document.title = projet ? `${projet.nom} — Emilie Rocherieux` : 'Emilie Rocherieux — Portfolio' }, [projet])

  const accueil = () => go({ k: 'liste', tab: 'tout' })
  return (
    <MotionConfig reducedMotion="user">
      <div className="scene">
        <Objets run={run} />
        <motion.div key={run} className={`window ${ferme ? 'closed' : ''}`} initial={{ opacity: 0, y: 46, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 1, ease }}>
          <div className="chrome-bar">
            <div className="navs">
              <button onClick={() => pas(-1)} disabled={nav.i === 0} aria-label="Page précédente"><ArrowLeft size={18} /></button>
              <button onClick={() => pas(1)} disabled={nav.i === nav.stack.length - 1} aria-label="Page suivante"><ArrowRight size={18} /></button>
              <button onClick={() => setRun((r) => r + 1)} aria-label="Rejouer l’animation"><RotateCw size={16} /></button>
            </div>
            <div className="url"><Lock size={13} /><span>{adresse(view)}</span></div>
            <button className="avatar" onClick={() => go({ k: 'apropos' })} aria-label="À propos de moi">E</button>
          </div>
          <div className="body">
            <aside className="side">
              <div className="sideTop">
                <button className={`sq ${view.k === 'liste' ? 'sqOn' : ''}`} onClick={accueil} aria-label="Tous les projets" title="Tous les projets"><LayoutGrid size={19} /></button>
                <i className="sep" />
                <Lien href={MOI.github} label="GitHub"><GitHub /></Lien>
                <Lien href={`mailto:${MOI.email}`} label="M’écrire"><Mail size={19} /></Lien>
                <Lien href={MOI.cv} label="Mon CV"><FileText size={19} /></Lien>
              </div>
              <div className="notch">
                <svg aria-hidden><g><path className="nf" d="M-120 0H92C92 26 118 20 118 50S92 74 92 100H-120Z" /><path className="ns" d="M92 0C92 26 118 20 118 50S92 74 92 100" /></g></svg>
                <button className="fold" onClick={() => setFerme((f) => !f)} aria-label={ferme ? 'Ouvrir le menu' : 'Replier le menu'} aria-expanded={!ferme}><ChevronLeft size={18} /></button>
              </div>
              <div className="sideEnd" />
            </aside>
            <main className="main" ref={scroller}>
              <AnimatePresence mode="wait">
                <motion.div key={cle} className="page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.14 } }}>
                  {view.k === 'liste' && <Liste tab={view.tab} onTab={(t) => { if (t !== view.tab) setNav((n) => ({ stack: [...n.stack.slice(0, n.i + 1), { k: 'liste', tab: t }], i: n.i + 1 })) }} onOpen={(id) => go({ k: 'projet', id })} onAbout={() => go({ k: 'apropos' })} />}
                  {projet && <Fiche p={projet} onGo={(id) => go({ k: 'projet', id })} />}
                  {view.k === 'apropos' && <Apropos />}
                </motion.div>
              </AnimatePresence>
            </main>
          </div>
        </motion.div>
      </div>
    </MotionConfig>
  )
}
