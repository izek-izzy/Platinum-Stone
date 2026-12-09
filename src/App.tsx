import { useEffect, useState, type MouseEvent } from 'react'
import './App.css'

const publicAsset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`

const services = [
  {
    number: '01',
    kind: 'build',
    title: 'Construction & civil engineering',
    description:
      'Practical infrastructure, carefully planned and built for the people who depend on it.',
    items: ['Roads, bridges & pavements', 'Buildings & general civil works', 'Water, drainage & foundations'],
  },
  {
    number: '02',
    kind: 'industry',
    title: 'Industrial & technical projects',
    description:
      'Specialist installation and engineering support for essential services and industry.',
    items: ['Electrical & telecommunications', 'Pipelines, pumps & substations', 'Mechanical & plant installation'],
  },
  {
    number: '03',
    kind: 'supply',
    title: 'Procurement & consultancy',
    description:
      'Responsive sourcing and professional support, shaped around each client’s requirements.',
    items: ['Hardware, electricals & auto parts', 'Office & computer consumables', 'Immigration consultancy'],
  },
]

const projects = [
  {
    slug: 'manyeta-health-post',
    image: publicAsset('/images/health-post.jpg'),
    imageAlt: 'Completed community health post',
    category: 'Community infrastructure',
    title: 'Manyeta Health Post',
    detailTitle: 'Construction of Manyeta Health Post',
    description: 'Construction of Manyeta Health Post for Rufunsa Town Council, listed in the company profile as a 2024 project.',
    scope: 'Construction of Manyeta Health Post',
    client: 'Rufunsa Town Council',
    year: '2024',
    className: 'project-card--health',
  },
  {
    slug: 'water-scheme',
    image: publicAsset('/images/water-scheme.jpg'),
    imageAlt: 'Water scheme construction and supply work',
    category: 'Water & sanitation',
    title: 'Water scheme supply & construction',
    detailTitle: 'Supply & Construction Water Scheme',
    description: 'A water scheme supply and construction project listed in the company profile for Kawambwa Town Council.',
    scope: 'Supply and construction of a water scheme',
    client: 'Kawambwa Town Council',
    year: '2023',
    className: 'project-card--water',
  },
  {
    slug: 'mwami-hospital-water-works',
    image: publicAsset('/images/water-tower.jpg'),
    imageAlt: 'Elevated water tank and supporting tower',
    category: 'Water infrastructure',
    title: 'Pumps & borehole rehabilitation',
    detailTitle: 'Pumps, borehole and tank works at Mwami Adventist Hospital',
    description: 'The project reference covers pump supply, borehole equipping and tank rehabilitation at Mwami Adventist Hospital in Chipata.',
    scope: 'Supply of pumps, borehole equipping, and rehabilitation of the tank at Mwami Adventist Hospital in Chipata',
    client: 'Eastern Water & Sanitation Company Limited',
    year: '2025',
    className: 'project-card--borehole',
  },
]

type Project = (typeof projects)[number]

const clients = [
  'Ministry of Health',
  'Ministry of Local Government',
  'Ministry of Housing & Infrastructure',
  'Ministry of Home Affairs',
  'Zambia National Service',
  'Zambia Electricity Supply Corporation (ZESCO)',
  'Mopani Copper Mines',
  'World Health Organization (WHO)',
  'Eastern Water & Sanitation Company Limited',
  'Lusaka Water & Sanitation Company Limited',
  'Probase Zambia Limited',
  'Zambia National Public Health Institute',
]

const values = [
  {
    number: '01',
    id: 'integrity',
    title: 'Integrity',
    summary: 'Honest relationships and the highest ethical standards in every engagement.',
    details: 'Platinum Stone upholds high ethical standards in its business dealings. Honesty and respect for customers guide how the company works and makes decisions.',
  },
  {
    number: '02',
    id: 'quality',
    title: 'Quality',
    summary: 'Careful work, reliable products and excellence at every stage.',
    details: 'The company aims to deliver excellence in every product, service and project. Its profile describes quality as a strategic investment, never a compromise.',
  },
  {
    number: '03',
    id: 'teamwork',
    title: 'Teamwork',
    summary: 'Working closely with clients, partners and our people to deliver together.',
    details: 'Platinum Stone values collaboration to achieve shared goals and superior results. The profile also connects teamwork with creativity, innovation and quality-driven work.',
  },
  {
    number: '04',
    id: 'commitment',
    title: 'Commitment',
    summary: 'Focused on client expectations, safe delivery and continuous improvement.',
    details: 'The company dedicates itself to meeting client expectations and continuously improving its services, with a broader focus on delivering value, efficiency and sustainability.',
  },
]

function BrandMark() {
  return (
    <svg
      className="brand-mark"
      viewBox="0 0 52 38"
      role="img"
      aria-label="Platinum Stone logo"
    >
      <rect x="0" y="0" width="25" height="38" rx="1" fill="currentColor" />
      <path
        d="M5 24h15M7 22l1-8c.2-1.6 1.7-2.8 3.3-2.8h3.4c1.6 0 3.1 1.2 3.3 2.8l1 8m-11.2-7.5h11.4M9 15v5m4-8v8m4-5v5M4 24v3h17v-3m-8.5 3v3"
        fill="none"
        stroke="#f3b622"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
      <rect x="27" y="0" width="25" height="38" rx="1" fill="#f3b622" />
      <circle cx="39.5" cy="19" r="6.4" fill="none" stroke="#151512" strokeWidth="2" />
      <circle cx="39.5" cy="19" r="2.1" fill="#151512" />
      <path
        d="M39.5 7v3.1m0 17.8V31m12-12h-3.1m-17.8 0h-3.1m20.5-8.5-2.2 2.2m-12.6 12.6L31 27.5m17 0-2.2-2.2m-12.6-12.6L31 10.5"
        stroke="#151512"
        strokeLinecap="round"
        strokeWidth="2"
      />
    </svg>
  )
}

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return diagonal ? (
    <svg aria-hidden="true" viewBox="0 0 18 18" fill="none">
      <path d="M4 14 14 4M5 4h9v9" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 18 18" fill="none">
      <path d="M2.5 9h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  )
}

function ServiceIcon({ kind }: { kind: string }) {
  let artwork

  if (kind === 'build') {
    artwork = (
      <>
        <path d="M4 19.5h16M6.5 19.5V9.2L12 5l5.5 4.2v10.3M9.5 19.5v-6h5v6M4 9.5l8-6 8 6" />
        <path d="M8.5 10.5h.01M15.5 10.5h.01" />
      </>
    )
  } else if (kind === 'industry') {
    artwork = (
      <>
        <path d="M4 20V9l5.3 3.2V9l5.3 3.2V5L20 8.5V20H4Z" />
        <path d="M7.5 16h.01m4.5 0h.01m4.5 0h.01m-9 4v-3m4.5 3v-3m4.5 3v-3" />
      </>
    )
  } else {
    artwork = (
      <>
        <path d="M4 7.5h16v13H4zM7 7.5V5h10v2.5M4 12h16m-9 0v8.5" />
        <path d="M7 16h2m6 0h2" />
      </>
    )
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
        {artwork}
      </g>
    </svg>
  )
}

const basePath = import.meta.env.BASE_URL === '/' ? '' : import.meta.env.BASE_URL.replace(/\/$/, '')
const withBasePath = (path: string) => `${basePath}${path || '/'}`

const pagePaths = {
  home: withBasePath('/'),
  about: withBasePath('/about'),
  services: withBasePath('/services'),
  projects: withBasePath('/projects'),
  clients: withBasePath('/clients'),
  contact: withBasePath('/contact'),
} as const

type Page = keyof typeof pagePaths

type RouteState = { page: Page | null; project: Project | null }

function normalizeLocationPath(pathname: string): string {
  let normalizedPath = pathname.replace(/\/+$/, '') || '/'
  if (basePath && (normalizedPath === basePath || normalizedPath.startsWith(`${basePath}/`))) {
    normalizedPath = normalizedPath.slice(basePath.length) || '/'
  }
  return normalizedPath
}

const pageTitles: Record<Page, string> = {
  home: 'Platinum Stone Limited | Built on Trust',
  about: 'About | Platinum Stone Limited',
  services: 'Services | Platinum Stone Limited',
  projects: 'Projects | Platinum Stone Limited',
  clients: 'Clients | Platinum Stone Limited',
  contact: 'Contact | Platinum Stone Limited',
}

function getPage(pathname: string): Page | null {
  const normalizedPath = normalizeLocationPath(pathname)
  const entry = Object.entries(pagePaths).find(([, path]) => normalizeLocationPath(path) === normalizedPath)
  return entry ? (entry[0] as Page) : null
}

function getRoute(pathname: string): RouteState {
  const normalizedPath = normalizeLocationPath(pathname)
  const project = projects.find(({ slug }) => normalizedPath === `/projects/${slug}`)
  if (project) return { page: 'projects', project }

  return { page: getPage(normalizedPath), project: null }
}

function getInitialRoute(): RouteState {
  const route = getRoute(window.location.pathname)
  if (route.page !== 'home' || !window.location.hash) return route

  const legacyHashPages: Record<string, Page> = {
    '#about': 'about',
    '#services': 'services',
    '#projects': 'projects',
    '#values': 'about',
    '#contact': 'contact',
  }
  const page = legacyHashPages[window.location.hash]
  return page ? { page, project: null } : route
}

function App() {
  const [route, setRoute] = useState<RouteState>(getInitialRoute)
  const { page, project } = route
  const [menuOpen, setMenuOpen] = useState(false)
  const [expandedValue, setExpandedValue] = useState<string | null>(null)
  const [selectedClient, setSelectedClient] = useState<string | null>(null)
  const selectedClientProject = projects.find(({ client }) => client === selectedClient)

  useEffect(() => {
    const handlePopState = () => {
      setRoute(getRoute(window.location.pathname))
      setMenuOpen(false)
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  useEffect(() => {
    if (!page) {
      document.title = 'Page not found | Platinum Stone Limited'
      window.scrollTo(0, 0)
      return
    }

    document.title = project
      ? `${project.title} | Projects | Platinum Stone Limited`
      : pageTitles[page]
    if (window.location.hash) {
      requestAnimationFrame(() => {
        document.getElementById(decodeURIComponent(window.location.hash.slice(1)))?.scrollIntoView()
      })
    } else {
      window.scrollTo(0, 0)
    }

    const revealItems = document.querySelectorAll<HTMLElement>('.reveal')
    if (!('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -64px 0px', threshold: 0.12 },
    )

    revealItems.forEach((item) => {
      item.classList.remove('is-visible')
      item.classList.add('reveal-ready')
      observer.observe(item)
    })

    return () => observer.disconnect()
  }, [page, project])

  const handleNavigation = (event: MouseEvent<HTMLElement>) => {
    const target = event.target
    if (!(target instanceof Element)) return

    const link = target.closest('a')
    if (!link || link.target === '_blank') return

    const url = new URL(link.href)
    const nextRoute = getRoute(url.pathname)
    if (url.origin !== window.location.origin || !nextRoute.page) return

    if (url.pathname === window.location.pathname) {
      if (!url.hash) event.preventDefault()
    } else {
      event.preventDefault()
      window.history.pushState(null, '', `${url.pathname}${url.hash}`)
      setRoute(nextRoute)
    }
    setMenuOpen(false)
  }

  const navigation: { page: Page; label: string }[] = [
    { page: 'home', label: 'Home' },
    { page: 'about', label: 'About' },
    { page: 'services', label: 'Services' },
    { page: 'projects', label: 'Projects' },
    { page: 'clients', label: 'Clients' },
  ]

  return (
    <div onClick={handleNavigation}>
      <header className={`site-header${menuOpen ? ' menu-open' : ''}`}>
        <div className="header-shell page-wrap">
          <a className="brand" href={pagePaths.home} aria-label="Platinum Stone Limited home">
            <BrandMark />
            <span className="brand-name">
              Platinum Stone
              <span>Limited</span>
            </span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
          >
            <span />
            <span />
          </button>

          <nav
            id="primary-navigation"
            className={`primary-navigation${menuOpen ? ' is-open' : ''}`}
            aria-label="Main navigation"
          >
            {navigation.map(({ page: navPage, label }) => (
              <a
                href={pagePaths[navPage]}
                aria-current={page === navPage ? 'page' : undefined}
                key={navPage}
              >
                {label}
              </a>
            ))}
            <a
              className="nav-contact"
              href={pagePaths.contact}
              aria-current={page === 'contact' ? 'page' : undefined}
            >
              Get in touch <ArrowIcon diagonal />
            </a>
          </nav>
        </div>
      </header>

      <main>
        {page === 'home' && (
          <>
            <section className="hero" aria-labelledby="hero-title">
              <img
                className="hero-image"
                src={publicAsset('/images/site-construction.jpg')}
                alt="Platinum Stone construction team at work on a building project"
                fetchPriority="high"
              />
              <div className="hero-overlay" />
              <div className="hero-content page-wrap">
                <div className="hero-copy">
                  <p className="eyebrow eyebrow--light"><span /> Building in Zambia since 2016</p>
                  <h1 id="hero-title">
                    A stronger future
                    <span>starts with a solid foundation.</span>
                  </h1>
                  <p className="hero-description">
                    Construction, engineering and essential supply — delivered with the care,
                    quality and integrity your project deserves.
                  </p>
                  <div className="hero-actions">
                    <a className="button button--gold" href={pagePaths.projects}>
                      Explore our work <ArrowIcon />
                    </a>
                    <a className="button button--outline" href={pagePaths.contact}>
                      Talk to our team
                    </a>
                  </div>
                </div>
                <div className="hero-note">
                  <span className="hero-note-rule" />
                  <p>A history rich in value.<br />A future built to last.</p>
                </div>
              </div>
              <a className="hero-scroll" href="#company-highlights" aria-label="View company highlights">
                <span />
                Discover Platinum Stone
              </a>
              <div className="hero-index" aria-hidden="true">01 / 04</div>
            </section>

            <section className="intro-band" id="company-highlights" aria-label="Company highlights">
              <div className="intro-band-inner page-wrap">
                <div className="intro-band-lead">
                  <span className="intro-mark">PS</span>
                  <p>Reliable delivery.<br /><strong>Lasting value.</strong></p>
                </div>
                <div className="intro-stat">
                  <span>2016</span>
                  <p>Established in Zambia</p>
                </div>
                <div className="intro-stat">
                  <span>3</span>
                  <p>Core service areas</p>
                </div>
                <div className="intro-stat">
                  <span>12</span>
                  <p>Major clients named</p>
                </div>
              </div>
            </section>
          </>
        )}

        {page === 'about' && (
          <>
            <section className="about-section section-pad">
              <div className="page-wrap about-grid">
                <div className="about-visual reveal">
                  <img
                    className="about-photo"
                    src={publicAsset('/images/planning.jpg')}
                    alt="Construction planning materials and a hard hat"
                    loading="lazy"
                  />
                  <div className="about-stamp">
                    <BrandMark />
                    <span>Zambian owned<br />Built on trust</span>
                  </div>
                  <div className="about-image-caption">
                    <span>01 — Our foundation</span>
                    <span>Quality in every detail</span>
                  </div>
                </div>
                <div className="about-copy reveal">
                  <p className="eyebrow"><span /> About Platinum Stone</p>
                  <h1>Local roots.<br /><em>Lasting impact.</em></h1>
                  <p className="section-lead">
                    Platinum Stone Limited is a Zambian-owned company, incorporated in 2016 and
                    headquartered in Lusaka.
                  </p>
                  <p className="body-copy">
                    From supplying essential goods to delivering construction and engineering
                    projects, we have grown into a trusted partner for clients across the public
                    and private sectors. We bring people, technical skills and dependable
                    delivery together to create real value.
                  </p>
                  <a className="text-link" href={`${pagePaths.about}#values`}>
                    What guides us <ArrowIcon />
                  </a>
                  <div className="about-details">
                    <div>
                      <span className="detail-label">Head office</span>
                      <span>Olympia Park, Lusaka</span>
                    </div>
                    <div>
                      <span className="detail-label">Registered</span>
                      <span>PACRA · 2016</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="values-section section-pad" id="values">
              <div className="page-wrap values-grid">
                <div className="values-intro reveal">
                  <p className="eyebrow"><span /> The Platinum Stone difference</p>
                  <h2>Good work is<br /><em>built on good values.</em></h2>
                  <p className="section-lead">
                    We believe quality and integrity are strategic investments — never compromises.
                  </p>
                  <a className="text-link" href={pagePaths.contact}>
                    Build with confidence <ArrowIcon />
                  </a>
                </div>
                <div className="values-list">
                  {values.map((value) => {
                    const isExpanded = expandedValue === value.id
                    const detailId = `value-detail-${value.id}`

                    return (
                      <article className={`value-item reveal${isExpanded ? ' is-expanded' : ''}`} key={value.id}>
                        <button
                          className="value-trigger"
                          type="button"
                          aria-expanded={isExpanded}
                          aria-controls={detailId}
                          onClick={() => setExpandedValue(isExpanded ? null : value.id)}
                        >
                          <span className="value-index">{value.number}</span>
                          <span className="value-trigger-copy">
                            <span className="value-title">{value.title}</span>
                            <span className="value-summary">{value.summary}</span>
                          </span>
                          <span className={`value-symbol${isExpanded ? ' is-open' : ''}`} aria-hidden="true">+</span>
                        </button>
                        <div className="value-detail" id={detailId} hidden={!isExpanded}>
                          <p>{value.details}</p>
                        </div>
                      </article>
                    )
                  })}
                </div>
              </div>
            </section>
          </>
        )}

        {page === 'services' && (
          <section className="services-section section-pad">
            <div className="page-wrap">
              <div className="section-heading reveal">
                <div>
                  <p className="eyebrow"><span /> What we do</p>
                  <h1>Capability to<br /><em>move you forward.</em></h1>
                </div>
                <p className="heading-note">
                  One accountable partner, from essential supply to complex works. Our team
                  brings practical experience to every stage.
                </p>
              </div>

              <div className="service-grid">
                {services.map((service) => (
                  <article className="service-card reveal" key={service.number}>
                    <div className="service-card-top">
                      <span className="service-number">{service.number}</span>
                      <span className="service-icon"><ServiceIcon kind={service.kind} /></span>
                    </div>
                    <h2>{service.title}</h2>
                    <p>{service.description}</p>
                    <ul>
                      {service.items.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                    <a className="card-link" href={pagePaths.contact} aria-label={`Ask us about ${service.title}`}>
                      Discuss a project <ArrowIcon />
                    </a>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {page === 'projects' && !project && (
          <section className="projects-section section-pad">
            <div className="page-wrap">
              <div className="section-heading section-heading--projects reveal">
                <div>
                  <p className="eyebrow eyebrow--light"><span /> Selected project references</p>
                  <h1>Work that makes<br /><em>a difference.</em></h1>
                </div>
                <p className="heading-note heading-note--light">
                  A selection of project references from our company profile — each one a
                  reflection of our commitment to reliable delivery.
                </p>
              </div>

              <div className="project-grid">
                {projects.map((item) => (
                  <a
                    className={`project-card ${item.className} reveal`}
                    href={withBasePath(`/projects/${item.slug}`)}
                    aria-label={`View project details: ${item.title}`}
                    key={item.slug}
                  >
                    <div className="project-image-wrap">
                      <img src={item.image} alt={item.imageAlt} loading="lazy" />
                      <span className="project-year">{item.year}</span>
                      <span className="project-arrow" aria-hidden="true"><ArrowIcon diagonal /></span>
                    </div>
                    <div className="project-info">
                      <span className="project-category">{item.category}</span>
                      <h2>{item.title}</h2>
                      <p>{item.client}</p>
                    </div>
                  </a>
                ))}
              </div>
              <div className="projects-footnote">
                <span className="gold-dot" />
                <p>Projects and client references shown as listed in the 2025 company profile.</p>
              </div>
            </div>
          </section>
        )}

        {page === 'projects' && project && (
          <section className="project-detail-section section-pad">
            <div className="page-wrap">
              <a className="project-back-link" href={pagePaths.projects}>
                <ArrowIcon /> All projects
              </a>
              <div className="project-detail-grid">
                <div className="project-detail-image reveal">
                  <img src={project.image} alt={project.imageAlt} />
                  <span className="project-year">{project.year}</span>
                </div>
                <div className="project-detail-copy reveal">
                  <p className="eyebrow"><span /> {project.category}</p>
                  <h1>{project.detailTitle}</h1>
                  <p className="section-lead">{project.description}</p>
                  <dl className="project-facts">
                    <div>
                      <dt>Client</dt>
                      <dd>{project.client}</dd>
                    </div>
                    <div>
                      <dt>Year</dt>
                      <dd>{project.year}</dd>
                    </div>
                    <div>
                      <dt>Project type</dt>
                      <dd>{project.category}</dd>
                    </div>
                    <div className="project-fact--scope">
                      <dt>Scope listed in the company profile</dt>
                      <dd>{project.scope}</dd>
                    </div>
                  </dl>
                  <p className="project-source-note">
                    Project reference details are based on the 2025 company profile.
                  </p>
                  <a className="text-link" href={pagePaths.contact}>
                    Discuss a similar project <ArrowIcon />
                  </a>
                </div>
              </div>
            </div>
          </section>
        )}

        {page === 'clients' && (
          <section className="clients-section clients-section--page section-pad" aria-labelledby="clients-title">
            <div className="page-wrap clients-inner">
              <div className="clients-heading reveal">
                <p className="eyebrow"><span /> Relationships built on trust</p>
                <h1 id="clients-title">Trusted across sectors.</h1>
                <p>Selected organizations listed among our major clients.</p>
              </div>
              <ul className="client-list reveal">
                {clients.map((client) => (
                  <li key={client}>
                    <button
                      className="client-button"
                      type="button"
                      aria-pressed={selectedClient === client}
                      aria-controls="selected-client-info"
                      onClick={() => setSelectedClient((current) => current === client ? null : client)}
                    >
                      {client}
                    </button>
                  </li>
                ))}
              </ul>
              <div id="selected-client-info" className="selected-client-region" aria-live="polite">
                {selectedClient && (
                  <aside className="selected-client-panel">
                    <div>
                      <p className="eyebrow"><span /> Major client reference</p>
                      <h2>{selectedClient}</h2>
                      <p>
                        This organization is named among Platinum Stone Limited’s major clients
                        in the 2025 company profile.
                      </p>
                      {selectedClientProject && (
                        <a className="text-link" href={withBasePath(`/projects/${selectedClientProject.slug}`)}>
                          View related project: {selectedClientProject.title} <ArrowIcon />
                        </a>
                      )}
                    </div>
                    <button
                      className="client-panel-close"
                      type="button"
                      aria-label="Close client details"
                      onClick={() => setSelectedClient(null)}
                    >
                      ×
                    </button>
                  </aside>
                )}
              </div>
            </div>
          </section>
        )}

        {page === 'contact' && (
          <section className="contact-section">
            <div className="contact-top page-wrap reveal">
              <p className="eyebrow eyebrow--light"><span /> Let’s build together</p>
              <h1>Have a project<br /><em>in mind?</em></h1>
              <p className="contact-lead">
                Tell us what you’re planning. We’d be glad to explore how Platinum Stone can
                help bring it to life.
              </p>
              <a className="button button--gold" href="mailto:Platinumstone2025@gmail.com">
                Start a conversation <ArrowIcon diagonal />
              </a>
            </div>
            <div className="contact-details">
              <div className="page-wrap contact-details-grid">
                <div className="contact-detail">
                  <span className="contact-label">Visit us</span>
                  <a
                    href="https://maps.google.com/?q=Plot+No.+6282+Mapepe+Street,+Olympia+Park,+Lusaka"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Plot No. 6282, Mapepe Street<br />Olympia Park, Lusaka <ArrowIcon diagonal />
                  </a>
                </div>
                <div className="contact-detail">
                  <span className="contact-label">Call us</span>
                  <a href="tel:+260977154248">+260 977 154 248</a>
                  <a href="tel:+260975930798">+260 975 930 798</a>
                  <a href="tel:+260977313696">+260 977 313 696</a>
                </div>
                <div className="contact-detail">
                  <span className="contact-label">Email us</span>
                  <a href="mailto:Platinumstone2025@gmail.com">Platinumstone2025@gmail.com</a>
                </div>
              </div>
            </div>
          </section>
        )}

        {page === null && (
          <section className="not-found-section section-pad">
            <div className="page-wrap">
              <p className="eyebrow"><span /> Page not found</p>
              <h1>This page isn’t<br /><em>part of our story.</em></h1>
              <a className="button button--gold" href={pagePaths.home}>Return home <ArrowIcon /></a>
            </div>
          </section>
        )}
      </main>

      <footer className="site-footer">
        <div className="page-wrap footer-main">
          <a className="brand brand--footer" href={pagePaths.home} aria-label="Platinum Stone Limited home">
            <BrandMark />
            <span className="brand-name">
              Platinum Stone
              <span>Limited</span>
            </span>
          </a>
          <p>A history rich in value.<br />A future built to last.</p>
          <a className="back-to-top" href={pagePaths.home}>
            Back to home <span><ArrowIcon diagonal /></span>
          </a>
        </div>
        <div className="page-wrap footer-bottom">
          <span>© Platinum Stone Limited</span>
          <span>Lusaka, Zambia</span>
          <span>Built on trust. Delivered with purpose.</span>
        </div>
      </footer>
    </div>
  )
}

export default App
