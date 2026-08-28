import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';

const navItems = ['ABOUT US', 'PRODUCTS', 'CAREER', 'CONTACTS'];

const metrics = [
  { id: '01', label: 'system reliability', value: '98,7%' },
  { id: '02', label: 'less power consumption', value: '-30%' },
  { id: '03', label: 'countries receive data', value: '+60' },
  { id: '04', label: 'engineers and analysts', value: '100+' },
];

function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <div className="leading-none text-white">
      <div
        className={`orvion-mark font-black tracking-[-0.12em] ${
          compact ? 'text-[1.35rem]' : 'text-[clamp(4.8rem,20vw,18.5rem)]'
        }`}
      >
        ORVION
      </div>
      {!compact && (
        <div className="space-mark -mt-[0.13em] text-right text-[clamp(2.3rem,7.4vw,8rem)] font-black tracking-[0.12em]">
          SPACE
        </div>
      )}
    </div>
  );
}

function CornerFrame({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`corner-frame ${className}`}>{children}</div>;
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 42);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <main className="min-h-screen overflow-hidden bg-[#0d0d0b] text-zinc-100 selection:bg-white selection:text-black">
      <header
        className={`fixed inset-x-0 top-0 z-50 transition duration-500 ${
          scrolled ? 'border-b border-white/10 bg-[#080807]/80 backdrop-blur-xl' : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-[1510px] items-center justify-between px-4 py-3 sm:px-7 lg:px-8">
          <a href="#top" aria-label="Orvion Space home" className="group inline-flex items-center gap-2">
            <Wordmark compact />
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className="nav-link text-[0.63rem] font-bold uppercase tracking-[-0.03em] text-white/85 transition hover:text-white"
              >
                {item}
              </a>
            ))}
          </nav>

          <button className="group grid h-9 w-9 place-items-center md:hidden" aria-label="Open menu">
            <span className="relative h-3 w-5 before:absolute before:left-0 before:top-0 before:h-px before:w-full before:bg-white before:transition before:content-[''] after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:bg-white after:transition after:content-[''] group-hover:before:w-3 group-hover:after:w-4" />
          </button>
        </div>
      </header>

      <section id="top" className="relative min-h-[100svh] overflow-hidden bg-black">
        <div className="star-field" />
        <img
          src="/images/satellite-hero.jpg"
          alt="Satellite orbiting above the planet"
          className="hero-media absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_51%_46%,transparent_0,transparent_23%,rgba(0,0,0,.28)_40%,rgba(0,0,0,.76)_78%,#0d0d0b_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0d0d0b] to-transparent" />

        <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1510px] flex-col px-4 pb-10 pt-16 sm:px-7 lg:px-8">
          <div className="pointer-events-none mt-3 animate-rise">
            <Wordmark />
          </div>

          <div className="mt-auto grid items-end gap-8 md:grid-cols-[minmax(0,22rem)_1fr_minmax(12rem,18rem)]">
            <div className="animate-fade-in text-balance">
              <p className="mb-3 text-[0.72rem] font-bold uppercase tracking-[-0.02em] text-white">OUR MISSION</p>
              <p className="max-w-[17rem] font-mono text-[0.82rem] leading-[1.12] text-white/72 sm:text-sm">
                Make space an accessible tool for human development, not a distant dream.
              </p>
            </div>

            <div className="hidden md:block" />

            <a
              href="#contacts"
              className="cta-line group inline-flex h-16 items-center justify-center justify-self-start border border-white/35 bg-white/[0.055] px-10 font-mono text-[0.82rem] text-white transition duration-300 hover:border-white hover:bg-white hover:text-black md:justify-self-end"
            >
              get advice
              <span className="ml-3 h-px w-0 bg-current transition-all duration-300 group-hover:w-7" />
            </a>
          </div>
        </div>
      </section>

      <section id="about-us" className="relative bg-[#11110f] py-20 sm:py-28 lg:py-32">
        <div className="absolute inset-x-0 top-0 h-px bg-white/10" />
        <div className="mx-auto max-w-[1510px] px-4 sm:px-7 lg:px-8">
          <p className="mb-8 text-center font-mono text-[0.73rem] lowercase tracking-[-0.03em] text-white/75">
            * about us *
          </p>

          <div className="grid gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-20">
            <h1 className="max-w-[59rem] text-balance text-[clamp(2.1rem,5vw,6.7rem)] font-black uppercase leading-[0.82] tracking-[-0.095em] text-white">
              Orvion Space is a next-generation company creating satellites for Earth observation, communications, and scientific missions.
            </h1>

            <div className="self-end lg:pb-3">
              <div className="max-w-[28rem] font-mono text-[0.78rem] leading-[1.18] tracking-[-0.04em] text-white/55 sm:text-sm">
                <p>
                  Our satellites are developed from the ground up, from the design of orbital platforms to data transmission systems. We believe that innovation is born where ideas know no boundaries. That is why the Orvion team works at the intersection of aerospace engineering, AI, and sustainable manufacturing.
                </p>
                <p className="mt-5">
                  We do not just build satellites; we build the infrastructure of the future: systems that help us understand the planet, predict climate, connect the most remote places, and open up new horizons of exploration.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="products" className="relative isolate min-h-[92svh] overflow-hidden bg-[#11110f] pb-[43svh] pt-2 sm:pb-[35svh] lg:pb-0">
        <img
          src="/images/astronaut-moon.jpg"
          alt="Astronaut walking across the lunar surface"
          className="absolute inset-x-0 bottom-0 -z-10 h-[76svh] w-full object-cover object-[62%_50%] grayscale"
        />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-[80svh] bg-[linear-gradient(180deg,#11110f_0%,rgba(17,17,15,.12)_24%,rgba(17,17,15,.04)_72%,#11110f_100%)]" />
        <div className="absolute inset-y-0 left-0 -z-10 w-1/3 bg-gradient-to-r from-[#11110f] to-transparent" />

        <div className="mx-auto max-w-[1510px] px-4 sm:px-7 lg:px-8">
          <div className="grid auto-rows-[12rem] grid-cols-1 sm:auto-rows-[15.5rem] lg:grid-cols-3">
            {metrics.map((metric, index) => (
              <CornerFrame
                key={metric.id}
                className={`metric-panel flex flex-col justify-between px-5 py-4 sm:px-7 sm:py-5 ${
                  index === 3 ? 'lg:col-start-1 lg:ml-[12.6vw]' : ''
                }`}
              >
                <p className="font-mono text-[0.72rem] font-bold tracking-[-0.05em] text-white">
                  {metric.id} / {metric.label}
                </p>
                <p className="metric-value text-[clamp(4rem,7.2vw,8.2rem)] font-black leading-none tracking-[-0.14em] text-white">
                  {metric.value}
                </p>
              </CornerFrame>
            ))}
          </div>
        </div>
      </section>

      <footer id="contacts" className="relative bg-[#11110f] py-7">
        <div className="mx-auto grid max-w-[1510px] gap-8 px-4 sm:px-7 md:grid-cols-[1.35fr_.45fr_.45fr_.45fr] lg:px-8">
          <div>
            <Wordmark compact />
            <a href="#top" className="mt-8 inline-block font-mono text-[0.68rem] text-white/38 transition hover:text-white">
              Privacy Policy
            </a>
          </div>

          <div className="space-y-2 font-mono text-[0.68rem] uppercase text-white/80">
            <a href="#about-us" className="block transition hover:text-white">ABOUT US</a>
            <a href="#products" className="block transition hover:text-white">PRODUCTS</a>
          </div>

          <div className="space-y-2 font-mono text-[0.68rem] uppercase text-white/80">
            <a href="#career" className="block transition hover:text-white">CAREER</a>
            <a href="#contacts" className="block transition hover:text-white">CONTACTS</a>
          </div>

          <div className="flex items-start justify-start md:justify-end">
            <div className="flex items-center gap-3 border border-violet-500/55 px-3 py-2 font-mono text-[0.72rem] text-white/75">
              <span>VK</span>
              <span>4</span>
              <span>X</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}