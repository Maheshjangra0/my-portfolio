const { useEffect, useMemo, useRef, useState } = React;

// Initialize GSAP ScrollTrigger
if (typeof window !== 'undefined' && window.gsap) {
  gsap.registerPlugin(ScrollTrigger);
}

// Icons Components
const icons = {
  Sun: (props) => (
    <svg viewBox="0 0 24 24" className={props.className || 'w-5 h-5'} fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 3v2M12 19v2M4.22 4.22l1.41 1.41M18.36 18.36l1.41 1.41M1 12h2M21 12h2M4.22 19.78l1.41-1.41M18.36 5.64l1.41-1.41"/>
      <circle cx="12" cy="12" r="4" />
    </svg>
  ),
  Moon: (props) => (
    <svg viewBox="0 0 24 24" className={props.className || 'w-5 h-5'} fill="currentColor">
      <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>
    </svg>
  ),
  Menu: (props) => (
    <svg viewBox="0 0 24 24" className={props.className || 'w-6 h-6'} fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M3 6h18M3 12h18M3 18h18" />
    </svg>
  ),
  Close: (props) => (
    <svg viewBox="0 0 24 24" className={props.className || 'w-6 h-6'} fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M6 6l12 12M6 18L18 6" />
    </svg>
  ),
  ArrowRight: (props) => (
    <svg viewBox="0 0 24 24" className={props.className || 'w-5 h-5'} fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M5 12h14M13 5l7 7-7 7"/>
    </svg>
  ),
  Github: (props) => (
    <svg viewBox="0 0 24 24" className={props.className || 'w-5 h-5'} fill="currentColor">
      <path fillRule="evenodd" clipRule="evenodd"
        d="M12 .5a12 12 0 00-3.79 23.4c.6.11.82-.26.82-.58v-2.26c-3.34.73-4.04-1.6-4.04-1.6-.55-1.4-1.34-1.77-1.34-1.77-1.1-.76.08-.74.08-.74 1.22.09 1.86 1.25 1.86 1.25 1.08 1.85 2.84 1.32 3.53 1.01.11-.79.42-1.32.76-1.62-2.66-.3-5.46-1.33-5.46-5.91 0-1.31.47-2.38 1.25-3.22-.13-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 016 0c2.29-1.55 3.29-1.23 3.29-1.23.66 1.65.25 2.87.12 3.17.78.84 1.25 1.91 1.25 3.22 0 4.59-2.81 5.6-5.49 5.89.43.37.82 1.1.82 2.22v3.29c0 .32.22.7.82.58A12 12 0 0012 .5z" />
    </svg>
  ),
  Link: (props) => (
    <svg viewBox="0 0 24 24" className={props.className || 'w-5 h-5'} fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M10 14a5 5 0 007.07 0l1.41-1.41a5 5 0 00-7.07-7.07L10 6" />
      <path d="M14 10a5 5 0 00-7.07 0L5.5 11.43a5 5 0 007.07 7.07L14 18" />
    </svg>
  ),
  Mail: (props) => (
    <svg viewBox="0 0 24 24" className={props.className || 'w-5 h-5'} fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M4 6h16v12H4z" />
      <path d="M22 6l-10 7L2 6" />
    </svg>
  ),
  External: (props) => (
    <svg viewBox="0 0 24 24" className={props.className || 'w-4 h-4'} fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M14 3h7v7M21 3l-9 9" />
      <path d="M10 7H6a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-4" />
    </svg>
  )
};

// Utility Hooks
function useTheme() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = localStorage.getItem('theme');
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    try { localStorage.setItem('theme', theme); } catch (e) {}
  }, [theme]);
  return { theme, toggle: () => setTheme(t => t === 'dark' ? 'light' : 'dark') };
}

// Reusable Components
function Tag({ children }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-primary-500/10 dark:bg-primary-500/15 text-primary-700 dark:text-primary-200 border border-primary-500/20 px-3 py-1 text-xs font-medium">
      {children}
    </span>
  );
}

function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
      {eyebrow && <div className="text-xs tracking-widest uppercase text-primary-500 font-semibold mb-2">{eyebrow}</div>}
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
        <span className="gradient-text">{title}</span>
      </h2>
      {subtitle && <p className="mt-4 text-slate-600 dark:text-slate-400">{subtitle}</p>}
    </div>
  );
}

// Section Components
function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener('hashchange', close);
    window.addEventListener('scroll', close);
    return () => {
      window.removeEventListener('hashchange', close);
      window.removeEventListener('scroll', close);
    };
  }, []);
  const navItems = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];
  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mt-4 rounded-2xl nav-blur shadow-soft border border-slate-900/10 dark:border-white/10 bg-white/70 dark:bg-slate-900/60">
          <div className="flex items-center justify-between px-4 py-3">
            <a href="#" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 shadow-glass flex items-center justify-center">
                <span className="text-white font-bold">M</span>
              </div>
              <span className="font-semibold tracking-tight">Mahesh Jangra</span>
            </a>
            <div className="hidden md:flex items-center gap-6">
              {navItems.map(item => (
                <a key={item.name} href={item.href} className="text-sm text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 transition">
                  {item.name}
                </a>
              ))}
              <button aria-label="Toggle theme" onClick={onToggleTheme} className="rounded-full p-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition">
                {theme === 'dark' ? <icons.Sun /> : <icons.Moon className="w-5 h-5" />}
              </button>
              <a href="#contact" className="btn-primary inline-flex items-center gap-2 rounded-lg bg-primary-600 text-white px-4 py-2 shadow-glass hover:bg-primary-500">
                Hire me <icons.ArrowRight />
              </a>
            </div>
            <button className="md:hidden rounded-xl p-2 hover:bg-slate-100 dark:hover:bg-slate-800" onClick={() => setOpen(o => !o)} aria-label="Open navigation">
              {open ? <icons.Close /> : <icons.Menu />}
            </button>
          </div>
          {open && (
            <div className="md:hidden px-4 pb-4">
              <nav className="flex flex-col gap-3">
                {navItems.map(item => (
                  <a key={item.name} href={item.href} className="rounded-lg px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition">{item.name}</a>
                ))}
                <div className="flex items-center gap-3 pt-2">
                  <button onClick={onToggleTheme} className="rounded-lg px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2">
                    {theme === 'dark' ? <icons.Sun /> : <icons.Moon className="w-5 h-5" />} Theme
                  </button>
                  <a href="#contact" className="inline-flex items-center gap-2 rounded-lg bg-primary-600 text-white px-4 py-2 shadow-glass hover:bg-primary-500">
                    Hire me <icons.ArrowRight />
                  </a>
                </div>
              </nav>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

function Hero() {
  const blobRef1 = useRef(null);
  const blobRef2 = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const buttonsRef = useRef(null);
  
  useEffect(() => {
    const move = (e) => {
      const { innerWidth: w, innerHeight: h } = window;
      const x = (e.clientX / w - 0.5) * 20;
      const y = (e.clientY / h - 0.5) * 20;
      if (blobRef1.current) blobRef1.current.style.transform = `translate(${x}px, ${y}px)`;
      if (blobRef2.current) blobRef2.current.style.transform = `translate(${-x}px, ${-y}px)`;
    };
    window.addEventListener('mousemove', move);
    
    // GSAP animations for hero section
    if (typeof gsap !== 'undefined') {
      gsap.timeline()
        .from(titleRef.current, { 
          opacity: 0, 
          y: 30, 
          duration: 0.8, 
          ease: 'power3.out',
          rotationX: -20
        }, 0)
        .from(subtitleRef.current, { 
          opacity: 0, 
          y: 20, 
          duration: 0.6, 
          ease: 'power3.out' 
        }, 0.2)
        .from(buttonsRef.current, { 
          opacity: 0, 
          y: 20, 
          duration: 0.6, 
          ease: 'power3.out' 
        }, 0.4);
    }
    
    return () => window.removeEventListener('mousemove', move);
  }, []);
  return (
    <section className="relative pt-36 pb-20 sm:pb-28">
      <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
        <div ref={blobRef1} className="absolute -top-24 -left-24 w-72 h-72 sm:w-[28rem] sm:h-[28rem] rounded-full bg-primary-500/20 blur-3xl animate-pulseSoft"></div>
        <div ref={blobRef2} className="absolute -bottom-24 -right-24 w-72 h-72 sm:w-[26rem] sm:h-[26rem] rounded-full bg-accent-500/20 blur-3xl animate-pulseSoft"></div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div className="reveal">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-white/10 bg-white/60 dark:bg-slate-900/60 px-3 py-1 text-xs nav-blur">
              <span className="inline-block w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              Available for new projects
            </div>
            <h1 ref={titleRef} className="mt-5 font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
              Crafting delightful web experiences with <span className="gradient-text">React</span> & Tailwind
            </h1>
            <p ref={subtitleRef} className="mt-5 text-slate-600 dark:text-slate-400 max-w-xl">
              I'm Mahesh, a front-end developer who builds fast, accessible, and elegant products. I love clean UI, smooth animations, and robust architecture.
            </p>
            <div ref={buttonsRef} className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#projects" className="btn-primary inline-flex items-center gap-2 rounded-xl bg-primary-600 text-white px-5 py-3 shadow-glass hover:bg-primary-500">
                View Projects <icons.ArrowRight />
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 rounded-xl bg-slate-900/5 dark:bg-white/10 px-5 py-3 hover:bg-slate-900/10 dark:hover:bg-white/15">
                <icons.Mail /> Contact
              </a>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
              {[
                { label: 'Years', value: '2' },
                { label: 'Projects', value: '20' },
                { label: 'Clients', value: '10+' },
              ].map((s, i) => (
                <div key={i} className="rounded-xl border border-slate-200 dark:border-white/10 bg-white/60 dark:bg-slate-900/60 nav-blur px-4 py-3 text-center">
                  <div className="text-xl font-bold">{s.value}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="reveal">
            <div className="relative">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-primary-500/30 via-transparent to-accent-500/30 blur-2xl -z-10"></div>
              <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white/60 dark:bg-slate-900/60 nav-blur p-4 shadow-glass">
                <div className="aspect-[4/3] rounded-xl overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="mx-auto w-24 h-24 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 mb-4 shadow-glass"></div>
                      <div className="font-semibold text-lg">Mahesh Jangra</div>
                      <div className="text-sm text-slate-500 dark:text-slate-400">Front-end Developer</div>
                    </div>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3">
                    <div className="rounded-lg bg-white/70 dark:bg-slate-900/70 border border-slate-200 dark:border-white/10 p-3 nav-blur">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-500 dark:text-slate-400">Stack</span>
                        <div className="flex gap-2">
                          <Tag>React</Tag>
                          <Tag>TypeScript</Tag>
                          <Tag>Tailwind</Tag>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <p className="sr-only">Hero showcase card</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  const aboutSectionRef = useRef(null);
  const aboutCardsRef = useRef(null);
  
  useEffect(() => {
    // Parallax effect on scroll
    if (typeof gsap !== 'undefined' && aboutCardsRef.current) {
      gsap.to(aboutCardsRef.current, {
        y: -30,
        scrollTrigger: {
          trigger: aboutSectionRef.current,
          start: 'top center',
          end: 'bottom center',
          scrub: 1,
          markers: false
        }
      });
    }
  }, []);
  
  return (
    <section ref={aboutSectionRef} id="about" className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="About" title="A bit about me" subtitle="Design-minded engineer focused on building delightful user experiences." />
        <div ref={aboutCardsRef} className="grid lg:grid-cols-3 gap-8 items-start" style={{transformStyle: 'preserve-3d'}}>
          <div className="lg:col-span-2 reveal">
            <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white/60 dark:bg-slate-900/60 nav-blur p-6 shadow-soft">
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                I specialize in crafting modern, performant web apps with attention to accessibility and detail. From component systems and design tokens to complex data visualizations and 3D experiences, I deliver polished, scalable solutions.
              </p>
              <ul className="mt-6 grid sm:grid-cols-2 gap-4 text-sm">
                <li className="flex gap-3"><span className="text-primary-500">•</span> End-to-end front-end architecture</li>
                <li className="flex gap-3"><span className="text-primary-500">•</span> Design systems & UI engineering</li>
                <li className="flex gap-3"><span className="text-primary-500">•</span> Performance and accessibility</li>
                <li className="flex gap-3"><span className="text-primary-500">•</span> Animations and micro-interactions</li>
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#projects" className="inline-flex items-center gap-2 rounded-lg bg-slate-900/5 dark:bg-white/10 px-4 py-2 hover:bg-slate-900/10 dark:hover:bg-white/15">
                  Explore work <icons.ArrowRight />
                </a>
                <a href="#" onclick="return false" className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-white/10 px-4 py-2">
                  Download Resume <icons.External />
                </a>
              </div>
            </div>
          </div>
          <div className="reveal">
            <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white/60 dark:bg-slate-900/60 nav-blur p-5 shadow-soft">
              <div className="rounded-xl p-5 bg-gradient-to-br from-primary-500/15 via-accent-500/10 to-transparent">
                <div className="text-sm text-slate-500 dark:text-slate-400 mb-3">Current Focus</div>
                <div className="flex flex-wrap gap-2">
                  <Tag>TypeScript</Tag>
                  <Tag>R3F</Tag>
                  <Tag>Design Systems</Tag>
                  <Tag>DX Tooling</Tag>
                </div>
                <div className="mt-6 text-sm text-slate-500 dark:text-slate-400">Open to: freelance & full-time</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Projects Data & Components
const ALL_PROJECTS = [
  {
    id: 1,
    title: 'Image Compressor',
    category: 'Web',
    description: 'Fast and efficient image compression tool. Compress images without losing quality and download instantly.',
    tech: ['React', 'JavaScript', 'Tailwind CSS'],
    image: '',
    live: 'https://image-compressorr.netlify.app',
    source: 'https://github.com/Maheshjangra0/img-compressor'
  },
  {
    id: 2,
    title: 'Shayari Website',
    category: 'Web',
    description: 'A beautiful collection of Haryanvi shayari with an elegant user interface and smooth navigation.',
    tech: ['React', 'HTML', 'CSS', 'JavaScript'],
    image: '',
    live: 'https://haryanvishayari.netlify.app',
    source: 'https://github.com/Maheshjangra0/shayari-website'
  },
  {
    id: 3,
    title: 'PDF Compressor',
    category: 'Web',
    description: 'Compress PDF files efficiently while maintaining document quality. Simple, fast, and secure compression.',
    tech: ['React', 'JavaScript', 'Tailwind CSS'],
    image: '',
    live: 'https://pdf-compressorr.netlify.app',
    source: 'https://github.com/Maheshjangra0/pdf-compressor'
  }
];

function ProjectCard({ project, onOpen }) {
  const cardRef = useRef(null);
  const imageRef = useRef(null);
  
  useEffect(() => {
    // 3D rotation on mouse move
    const handleMouseMove = (e) => {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / 10;
      const rotateY = (centerX - x) / 10;
      
      if (typeof gsap !== 'undefined') {
        gsap.to(cardRef.current, {
          rotationX: rotateX,
          rotationY: rotateY,
          duration: 0.5,
          overwrite: 'auto'
        });
      }
    };
    
    const handleMouseLeave = () => {
      if (typeof gsap !== 'undefined') {
        gsap.to(cardRef.current, {
          rotationX: 0,
          rotationY: 0,
          duration: 0.6,
          ease: 'power2.out'
        });
      }
    };
    
    if (cardRef.current) {
      cardRef.current.addEventListener('mousemove', handleMouseMove);
      cardRef.current.addEventListener('mouseleave', handleMouseLeave);
    }
    
    return () => {
      if (cardRef.current) {
        cardRef.current.removeEventListener('mousemove', handleMouseMove);
        cardRef.current.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []);
  
  return (
    <div ref={cardRef} className="group rounded-2xl border border-slate-200 dark:border-white/10 bg-white/60 dark:bg-slate-900/60 nav-blur overflow-hidden shadow-soft hover:shadow-glass transition project-card-3d" style={{transformStyle: 'preserve-3d'}}>
      <div ref={imageRef} className="aspect-[16/9] bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 relative" style={{transformStyle: 'preserve-3d'}}>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 opacity-80 group-hover:opacity-100 transition"></div>
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-lg">{project.title}</h3>
          <span className="text-xs rounded-full px-2 py-1 bg-slate-900/5 dark:bg-white/10">{project.category}</span>
        </div>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{project.description}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.tech.map((t, i) => <Tag key={i}>{t}</Tag>)}
        </div>
        <div className="mt-4 flex items-center gap-2">
          <a href={project.live} className="inline-flex items-center gap-2 text-sm rounded-md px-3 py-2 bg-slate-900/5 dark:bg-white/10 hover:bg-slate-900/10 dark:hover:bg-white/15">
            <icons.Link /> Live
          </a>
          <a href={project.source} className="inline-flex items-center gap-2 text-sm rounded-md px-3 py-2 bg-slate-900/5 dark:bg-white/10 hover:bg-slate-900/10 dark:hover:bg-white/15">
            <icons.Github /> Code
          </a>
          <button onClick={() => onOpen(project)} className="ml-auto text-sm underline decoration-dotted hover:opacity-80">
            Details
          </button>
        </div>
      </div>
    </div>
  );
}

function Modal({ open, onClose, project }) {
  if (!open || !project) return null;
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose}></div>
      <div className="relative max-w-2xl w-full rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 nav-blur shadow-glass overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-white/10">
          <h3 className="font-semibold">{project.title}</h3>
          <button onClick={onClose} className="rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-800">
            <icons.Close className="w-5 h-5" />
          </button>
        </div>
        <div className="p-5">
          <p className="text-slate-600 dark:text-slate-400">{project.description}</p>
          <div className="mt-4 flex flex-wrap gap-2">{project.tech.map((t, i) => <Tag key={i}>{t}</Tag>)}</div>
          <div className="mt-6 flex gap-2">
            <a href={project.live} className="inline-flex items-center gap-2 rounded-md bg-primary-600 text-white px-4 py-2 hover:bg-primary-500">
              <icons.Link className="w-4 h-4" /> Live
            </a>
            <a href={project.source} className="inline-flex items-center gap-2 rounded-md border border-slate-200 dark:border-white/10 px-4 py-2">
              <icons.Github className="w-4 h-4" /> Repo
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function Projects() {
  const [filter, setFilter] = useState('All');
  const [active, setActive] = useState(null);
  const projectsGridRef = useRef(null);
  const categories = ['All', ...Array.from(new Set(ALL_PROJECTS.map(p => p.category)))];
  const filtered = useMemo(() => filter === 'All' ? ALL_PROJECTS : ALL_PROJECTS.filter(p => p.category === filter), [filter]);
  
  useEffect(() => {
    // GSAP stagger animation for project cards
    if (typeof gsap !== 'undefined' && projectsGridRef.current) {
      gsap.from(projectsGridRef.current.querySelectorAll('[data-project-card]'), {
        opacity: 0,
        y: 30,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out'
      });
    }
  }, [filtered]);
  return (
    <section id="projects" className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Work" title="Selected projects" subtitle="A curation of projects that showcase my range and attention to detail." />
        <div className="reveal flex flex-wrap items-center gap-2 justify-center mb-8">
          {categories.map(c => (
            <button key={c} onClick={() => setFilter(c)} className={`px-4 py-2 rounded-full border text-sm transition ${filter === c ? 'bg-primary-600 text-white border-primary-600' : 'bg-white/60 dark:bg-slate-900/60 border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-slate-800'}`}>
              {c}
            </button>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 reveal" ref={projectsGridRef}>
          {filtered.map(p => <div key={p.id} data-project-card><ProjectCard project={p} onOpen={setActive} /></div>)}
        </div>
        <Modal open={!!active} onClose={() => setActive(null)} project={active} />
      </div>
    </section>
  );
}

function Skills() {
  const skills = [
    { name: 'React', level: 95 },
    { name: 'JavaScript', level: 92 },
    { name: 'Tailwind CSS', level: 92 },
    { name: 'HTML & CSS', level: 90 },
    { name: 'Responsive Design', level: 93 },
    { name: 'Performance Optimization', level: 88 },
  ];
  const skillBarsRef = useRef(null);
  
  useEffect(() => {
    // GSAP animation for skill bars on scroll
    if (typeof gsap !== 'undefined' && skillBarsRef.current) {
      const bars = skillBarsRef.current.querySelectorAll('[data-skill-bar]');
      bars.forEach((bar, index) => {
        gsap.from(bar, {
          width: 0,
          duration: 1.2,
          ease: 'power3.out',
          delay: index * 0.1,
          scrollTrigger: {
            trigger: skillBarsRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none'
          }
        });
      });
    }
  }, []);
  return (
    <section id="skills" className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Skills" title="Core competencies" subtitle="Technologies and skills I use to build modern, efficient web applications." />
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="reveal rounded-2xl border border-slate-200 dark:border-white/10 bg-white/60 dark:bg-slate-900/60 nav-blur p-6 shadow-soft">
            <div className="text-sm text-slate-500 dark:text-slate-400 mb-3 font-semibold">Technologies & Tools</div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {['React', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3', 'Responsive Design', 'Git', 'Netlify', 'File Compression'].map((t, i) => (
                <div key={i} className="rounded-lg px-3 py-2 bg-slate-900/5 dark:bg-white/10 text-sm text-slate-700 dark:text-slate-300">
                  {t}
                </div>
              ))}
            </div>
            <div className="mt-6 text-sm text-slate-600 dark:text-slate-400">
              Proficient in building responsive, user-friendly web applications. I specialize in creating efficient compression tools and beautiful web interfaces with modern technologies.
            </div>
          </div>
          <div className="reveal rounded-2xl border border-slate-200 dark:border-white/10 bg-white/60 dark:bg-slate-900/60 nav-blur p-6 shadow-soft" ref={skillBarsRef}>
            <div className="space-y-4">
              {skills.map((s, i) => (
                <div key={i}>
                  <div className="flex justify-between text-sm mb-1">
                    <span>{s.name}</span><span className="text-slate-500 dark:text-slate-400">{s.level}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-200/60 dark:bg-slate-800/60 overflow-hidden">
                    <div data-skill-bar className="h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-500" style={{width: s.level + '%'}}></div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 text-xs text-slate-500 dark:text-slate-400">
              Note: Values represent relative proficiency and real-world usage.
            </div>
          </div>
        </div>
        <div className="reveal mt-8">
          <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white/60 dark:bg-slate-900/60 nav-blur p-6 shadow-soft">
            <div className="text-sm text-slate-500 dark:text-slate-400 mb-4 font-semibold">Project Experience</div>
            <div className="space-y-3">
              <div className="rounded-lg border border-slate-200 dark:border-white/10 p-4 bg-slate-50 dark:bg-slate-800">
                <div className="font-semibold text-sm text-slate-800 dark:text-slate-200">Image Compressor</div>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Built a fast image compression tool using React and JavaScript. Implemented efficient file processing and quality preservation algorithms.</p>
              </div>
              <div className="rounded-lg border border-slate-200 dark:border-white/10 p-4 bg-slate-50 dark:bg-slate-800">
                <div className="font-semibold text-sm text-slate-800 dark:text-slate-200">PDF Compressor</div>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Developed a secure PDF compression utility with React. Optimized file handling for better performance and user experience.</p>
              </div>
              <div className="rounded-lg border border-slate-200 dark:border-white/10 p-4 bg-slate-50 dark:bg-slate-800">
                <div className="font-semibold text-sm text-slate-800 dark:text-slate-200">Shayari Website</div>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Created a beautiful collection platform using React, HTML, and CSS. Focused on elegant design and smooth user interactions.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Contact" title="Let's build something" subtitle="Have a project in mind or just want to say hi? Drop a message." />
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="reveal rounded-2xl border border-slate-200 dark:border-white/10 bg-white/60 dark:bg-slate-900/60 nav-blur p-6 shadow-soft">
            <form className="space-y-4">
              <div>
                <label className="text-sm text-slate-600 dark:text-slate-300">Name</label>
                <input className="mt-1 w-full rounded-lg border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-slate-900/70 px-3 py-2" placeholder="Your name" />
              </div>
              <div>
                <label className="text-sm text-slate-600 dark:text-slate-300">Email</label>
                <input type="email" className="mt-1 w-full rounded-lg border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-slate-900/70 px-3 py-2" placeholder="you@example.com" />
              </div>
              <div>
                <label className="text-sm text-slate-600 dark:text-slate-300">Message</label>
                <textarea rows="5" className="mt-1 w-full rounded-lg border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-slate-900/70 px-3 py-2" placeholder="Your message"></textarea>
              </div>
              <button type="submit" className="bg-primary-600 text-white px-5 py-2.5 rounded-lg hover:bg-primary-500">Send Message</button>
            </form>
          </div>
          <div className="reveal rounded-2xl border border-slate-200 dark:border-white/10 bg-white/60 dark:bg-slate-900/60 nav-blur p-6 shadow-soft">
            <div className="text-sm text-slate-500 dark:text-slate-400">Email</div>
            <div className="mt-2 font-medium">maheshjangra831@gmail.com</div>
            <div className="mt-6 text-sm text-slate-500 dark:text-slate-400 mb-3">Social Links</div>
            <div className="flex gap-3">
              <a href="https://github.com/Maheshjangra0" target="_blank" rel="noopener noreferrer" className="p-2 hover:bg-slate-900/10 dark:hover:bg-slate-800/50 rounded-lg transition" title="GitHub">
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 .5a12 12 0 00-3.79 23.4c.6.11.82-.26.82-.58v-2.26c-3.34.73-4.04-1.6-4.04-1.6-.55-1.4-1.34-1.77-1.34-1.77-1.1-.76.08-.74.08-.74 1.22.09 1.86 1.25 1.86 1.25 1.08 1.85 2.84 1.32 3.53 1.01.11-.79.42-1.32.76-1.62-2.66-.3-5.46-1.33-5.46-5.91 0-1.31.47-2.38 1.25-3.22-.13-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 016 0c2.29-1.55 3.29-1.23 3.29-1.23.66 1.65.25 2.87.12 3.17.78.84 1.25 1.91 1.25 3.22 0 4.59-2.81 5.6-5.49 5.89.43.37.82 1.1.82 2.22v3.29c0 .32.22.7.82.58A12 12 0 0012 .5z" />
                </svg>
              </a>
              <a href="https://www.linkedin.com/in/maheshjangra-14abc" target="_blank" rel="noopener noreferrer" className="p-2 hover:bg-slate-900/10 dark:hover:bg-slate-800/50 rounded-lg transition" title="LinkedIn">
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                  <path d="M6.94 6.5A1.94 1.94 0 114 4.56 1.94 1.94 0 016.94 6.5zM4.25 8.5H9.5V20H4.25zM13.5 8.5h4.56v1.57h.06c.63-1.12 2.17-2.3 4.46-2.3 4.78 0 5.66 3.15 5.66 7.25V20h-5.25v-5.15c0-1.23-.02-2.81-1.71-2.81-1.71 0-1.97 1.34-1.97 2.72V20H13.5z" />
                </svg>
              </a>
              <a href="https://www.instagram.com/_mxhesh.jxngra_" target="_blank" rel="noopener noreferrer" className="p-2 hover:bg-slate-900/10 dark:hover:bg-slate-800/50 rounded-lg transition" title="Instagram">
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.266.069 1.646.069 4.85 0 3.204-.012 3.584-.07 4.85-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.69.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1112.324 0 6.162 6.162 0 01-12.324 0zM12 16a4 4 0 100-8 4 4 0 000 8zm4.965-10.322a1.44 1.44 0 112.881.001 1.44 1.44 0 01-2.881-.001z" />
                </svg>
              </a>
            </div>
            <div className="mt-8 p-4 rounded-lg bg-primary-500/10 border border-primary-500/20">
              <div className="text-sm font-medium">Availability</div>
              <div className="text-xs text-slate-500 mt-1">Starting new projects from March 2026</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white/60 dark:bg-slate-900/60 nav-blur p-6 shadow-soft flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-sm text-slate-600 dark:text-slate-400">© {new Date().getFullYear()} Mahesh Jangra. All rights reserved.</div>
          <div className="flex items-center gap-3">
            <a href="#" className="text-sm hover:text-primary-500">Privacy</a>
            <a href="#" className="text-sm hover:text-primary-500">Terms</a>
            <a href="#top" className="text-sm hover:text-primary-500">Back to top</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Main App Component
function App() {
  const { theme, toggle } = useTheme();
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('is-visible');
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return (
    <div id="top">
      <Navbar theme={theme} onToggleTheme={toggle} />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

// Render App
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);

// React Native Web Demo Mount
(function mountRNWeb() {
  try {
    if (!window.ReactNativeWeb) return;
    const { AppRegistry, View, Text, StyleSheet, Pressable } = ReactNativeWeb;
    const styles = StyleSheet.create({
      card: {
        borderRadius: 12,
        padding: 16,
        backgroundColor: 'rgba(99,102,241,0.08)',
        borderColor: 'rgba(148,163,184,0.35)',
        borderWidth: 1,
      },
      title: { fontWeight: '700', fontSize: 16, color: 'rgb(226,232,240)' },
      subtitle: { marginTop: 4, fontSize: 12, color: 'rgb(148,163,184)' },
      button: { marginTop: 10, borderRadius: 8, backgroundColor: 'rgba(34,211,238,0.25)', paddingVertical: 8, paddingHorizontal: 12 }
    });
    function RNCard() {
      const [count, setCount] = React.useState(0);
      return React.createElement(View, { style: styles.card },
        React.createElement(Text, { style: styles.title }, "Hello from React Native Web"),
        React.createElement(Text, { style: styles.subtitle }, "This small card uses RN primitives (View/Text/Pressable)."),
        React.createElement(Pressable, { onPress: () => setCount(c => c + 1), style: styles.button },
          React.createElement(Text, null, "Tap count: " + count)
        )
      );
    }
    AppRegistry.registerComponent('RNCard', () => RNCard);
    const rootTag = document.getElementById('rn-mount');
    AppRegistry.runApplication('RNCard', { rootTag });
  } catch (e) {
    // RN Web unavailable; fail silently.
  }
})();
