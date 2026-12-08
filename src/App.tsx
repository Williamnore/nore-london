import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  CheckCircle,
  XCircle,
  Instagram,
  Play,
  Star,
  ArrowRight,
} from 'lucide-react';

// ─── Scroll-reveal hook ────────────────────────────────────────────────────────
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible');
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

// ─── CTA Button ───────────────────────────────────────────────────────────────
function CTAButton({
  size = 'md',
  className = '',
  label = 'Book Your Call',
}: {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  label?: string;
}) {
  const sizes = {
    sm: 'px-5 py-2.5 text-sm',
    md: 'px-7 py-4 text-base',
    lg: 'px-8 py-5 text-lg',
  };
  return (
    <a
      href="#booking"
      className={`inline-flex items-center gap-2 bg-accent text-white font-semibold tracking-tight rounded-full cta-glow transition-all duration-200 hover:scale-[1.03] active:scale-[0.97] ${sizes[size]} ${className}`}
    >
      {label}
      <ArrowRight size={size === 'sm' ? 14 : 16} strokeWidth={2.5} />
    </a>
  );
}

// ─── Header ───────────────────────────────────────────────────────────────────
function Header({ scrolled }: { scrolled: boolean }) {
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-base/90 backdrop-blur-xl border-b border-border'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="text-text font-display font-black text-base tracking-tight">nore<span className="text-accent">.</span>london</span>
        </div>
        <CTAButton size="sm" />
      </div>
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  const ref = useReveal();
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-5 pt-28 pb-24 overflow-hidden">
      {/* Cinematic Bolt-style backdrop */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden>
        {/* Deep navy base */}
        <div className="absolute inset-0" style={{ background: '#060A14' }} />
        {/* Giant electric-blue blob — left */}
        <div className="hero-blob hero-blob-blue" />
        {/* Secondary deep-blue blob — bottom left */}
        <div className="hero-blob hero-blob-blue2" />
        {/* Bright white/silver bloom — upper right */}
        <div className="hero-blob hero-blob-white" />
        {/* Orange light leak — top edge, warm wash with texture */}
        <div className="hero-leak" />
        {/* Subtle dot grid overlay */}
        <div className="hero-dots" />
        {/* Soft centre illumination so text pops */}
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 55% 45% at 50% 42%, rgba(30,80,180,0.18) 0%, transparent 70%)' }} />
        {/* Edge vignette */}
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 90% 90% at 50% 50%, transparent 45%, rgba(4,6,14,0.75) 100%)' }} />
        {/* Mobile-only dimming layer — tones down the bright blobs on small screens */}
        <div className="absolute inset-0 bg-black/50 md:hidden" />
      </div>

      <div ref={ref} className="reveal max-w-3xl mx-auto text-center">
        {/* Pill badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/25 bg-accent/8 text-accent text-[11px] font-semibold tracking-widest uppercase mb-8"
          style={{ backgroundColor: 'rgba(45,142,255,0.08)' }}
        >
          <span className="relative flex w-2 h-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
          </span>
          Done-For-You · London Business Owners
        </div>

        <h1 className="font-display font-black leading-[1.05] tracking-[-0.03em] text-text mb-4" style={{ textWrap: 'balance', fontSize: 'clamp(32px, 6vw, 58px)' }}>
          You're Excellent at the Work.{' '}
          <span className="text-text-muted">You're Invisible Online.</span>
          <br />
          <span className="text-blue-gradient">Nore.London</span>{' '}
          Fixes That.
        </h1>

        <p className="text-[clamp(15px,2vw,18px)] text-text-muted leading-relaxed max-w-xl mx-auto mb-10 font-medium" style={{ textWrap: 'balance' }}>
          We'll install our client getting system in <span className="text-accent font-semibold">7 days.</span>
        </p>

        <CTAButton size="lg" />

        <div className="mt-16 flex flex-col items-center gap-2">
          <span className="text-text-dim text-xs tracking-wide">See how it works</span>
          <ArrowDown size={16} className="text-text-dim animate-bounce" />
        </div>
      </div>
    </section>
  );
}

// ─── Logo Strip (ticker) ──────────────────────────────────────────────────────
function LogoStrip() {
  const brands = [
    'Jägermeister', 'Ducati', 'MOBO Awards', 'Netflix', 'JPMorgan',
    'Bentley', 'ASUS', 'Adobe', 'Dell', 'Sidemen', 'F1 Arcade',
    'Sprayground', 'Adidas', 'BYD',
  ];
  const all = [...brands, ...brands];
  return (
    <section className="relative py-14 overflow-hidden" style={{ backgroundColor: '#0A0A0F' }}>
      {/* Top / bottom border lines */}
      <div className="absolute inset-x-0 top-0 h-px" style={{ background: 'linear-gradient(90deg, transparent 0%, #2D8EFF44 50%, transparent 100%)' }} />
      <div className="absolute inset-x-0 bottom-0 h-px" style={{ background: 'linear-gradient(90deg, transparent 0%, #2D8EFF44 50%, transparent 100%)' }} />

      {/* Subtle blue radial glow behind the text */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(45,142,255,0.055) 0%, transparent 70%)' }} />

      <div className="relative max-w-6xl mx-auto px-5 text-center mb-8">
        <p className="text-[10px] tracking-[0.2em] uppercase font-semibold mb-1" style={{ color: '#2D8EFF' }}>
          Trusted by world-class brands
        </p>
        <h2 className="font-display font-black text-xl sm:text-2xl text-text tracking-tight">
          Businesses We've Worked With
        </h2>
      </div>

      {/* Fade masks on left & right */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none" style={{ background: 'linear-gradient(90deg, #0A0A0F 0%, transparent 100%)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none" style={{ background: 'linear-gradient(270deg, #0A0A0F 0%, transparent 100%)' }} />

        <div className="flex overflow-hidden">
          <div className="ticker-track flex items-center gap-14 whitespace-nowrap">
            {all.map((name, i) => (
              <span
                key={i}
                className="flex-shrink-0 select-none font-display font-bold text-base sm:text-lg tracking-wide transition-colors duration-200 cursor-default"
                style={{ color: 'rgba(240,239,255,0.45)' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#F0EFFF')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(240,239,255,0.45)')}
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── VSL (Video Sales Letter) ─────────────────────────────────────────────────
function VSLSection({ videoId = '' }: { videoId?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!videoId) return;
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [videoId]);

  const titleRef = useReveal();
  const thumb = videoId ? `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg` : '';
  const fallback = videoId ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg` : '';
  const [thumbSrc, setThumbSrc] = useState(thumb);
  useEffect(() => { setThumbSrc(thumb); }, [thumb]);

  return (
    <section className="py-24 px-5" style={{ backgroundColor: '#0A0A0F' }}>
      <div className="max-w-4xl mx-auto">
        <div ref={titleRef} className="reveal text-center mb-10">
          <p className="text-accent text-[10px] tracking-widest uppercase font-semibold mb-4">
            Watch This First
          </p>
          <h2 className="font-display text-[clamp(26px,5vw,48px)] font-black tracking-[-0.03em] text-text" style={{ textWrap: 'balance' }}>
            See Exactly How the{' '}
            <span className="text-blue-gradient">System Works</span>
          </h2>
        </div>

        <div
          ref={ref}
          className="relative group rounded-3xl overflow-hidden border border-white/10"
          style={{ boxShadow: '0 0 80px rgba(45,142,255,0.12)' }}
        >
          <div className="relative w-full aspect-video" style={{ background: 'linear-gradient(135deg, #080A12 0%, #0E1424 50%, #080A12 100%)' }}>
            {videoId && active ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
                title="How the system works"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            ) : (
              <div className="relative w-full h-full flex items-center justify-center">
                <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 60% 55% at 50% 50%, rgba(45,142,255,0.10) 0%, transparent 70%)' }} />
                <div className="absolute inset-0 pointer-events-none opacity-[0.07]" style={{ backgroundImage: 'radial-gradient(circle, rgba(150,180,255,0.6) 1px, transparent 1.4px)', backgroundSize: '26px 26px' }} />
                {videoId && thumbSrc ? (
                  <img
                    src={thumbSrc}
                    onError={() => setThumbSrc(fallback)}
                    alt="Video thumbnail"
                    className="absolute inset-0 w-full h-full object-cover"
                    loading="lazy"
                  />
                ) : null}
                <div className="relative flex flex-col items-center gap-4">
                  <div
                    className="w-20 h-20 rounded-full bg-accent flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                    style={{ boxShadow: '0 0 56px rgba(45,142,255,0.55)' }}
                  >
                    <Play size={32} fill="white" color="white" className="ml-1" />
                  </div>
                  {!videoId && (
                    <span className="text-text-dim text-xs tracking-wide uppercase font-semibold">Video Coming Soon</span>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Problem Section ──────────────────────────────────────────────────────────
function ProblemSection() {
  const titleRef = useReveal();
  const problems = [
    { text: 'Every job still comes from someone who already knows you.' },
    { text: 'Leads come in on Instagram. By the time you reply, they have gone quiet.' },
    { text: "Content is always on the to-do list. It never actually gets done." },
    { text: 'Clients trust you instantly in person. Online, you\'re a ghost.' },
    { text: 'You built this business to be great at the work. Not to become a part-time marketer.' },
  ];
  return (
    <section className="py-24 px-5">
      <div className="max-w-3xl mx-auto">
        <div ref={titleRef} className="reveal text-center mb-14">
          <p className="text-accent text-[10px] tracking-widest uppercase font-semibold mb-4">The Real Problem</p>
          <h2 className="font-display text-[clamp(30px,6vw,54px)] font-black leading-tight tracking-[-0.03em] text-text">
            Sound Familiar?
          </h2>
        </div>

        <div className="space-y-3">
          {problems.map((p, i) => {
            const ref = useReveal();
            return (
              <div
                key={i}
                ref={ref}
                className={`reveal reveal-delay-${i + 1} glass-card rounded-2xl px-6 py-5 flex items-start gap-4 hover:border-accent/20 transition-colors duration-200`}
              >
                <span
                  className="mt-1 w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 border border-accent/30"
                  style={{ background: 'rgba(45,142,255,0.08)' }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                </span>
                <p className="text-text text-[clamp(15px,2.5vw,18px)] font-medium leading-snug">{p.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── How It Works ─────────────────────────────────────────────────────────────
function HowItWorks() {
  const titleRef = useReveal();
  const steps = [
    {
      num: '01',
      title: 'Onboarding + Strategy',
      desc: 'Discovery call, competitor research, niche positioning. Your first content shoot is booked.',
    },
    {
      num: '02',
      title: 'Content Shoot',
      desc: 'One day. Done. Video and photo assets captured for an entire month of content.',
    },
    {
      num: '03',
      title: 'Ads Live Within 7 Days',
      desc: 'Copy written, creatives launched, ManyChat automation catching every lead the moment they comment or reply.',
    },
    {
      num: '04',
      title: 'Leads Land in Your Inbox',
      desc: 'Daily notifications. Full client portal tracking every enquiry from source to appointment.',
    },
    {
      num: '05',
      title: 'Review, Report & Refine',
      desc: 'Monthly data review, progress report, and strategy refinement. The system compounds over time.',
    },
  ];
  return (
    <section className="py-24 px-5" style={{ backgroundColor: '#0E0E12' }}>
      <div className="max-w-5xl mx-auto">
        <div ref={titleRef} className="reveal text-center mb-16">
          <p className="text-accent text-[10px] tracking-widest uppercase font-semibold mb-4">The Methodology</p>
          <h2 className="font-display text-[clamp(26px,5.5vw,50px)] font-black tracking-[-0.03em] text-text" style={{ textWrap: 'balance' }}>
            How the{' '}
            <span className="text-blue-gradient">London Client Growth System</span>{' '}
            Works
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-3">
          {steps.map((step, i) => {
            const ref = useReveal();
            return (
              <div key={step.num} ref={ref} className={`reveal reveal-delay-${i + 1}`}>
                <div className="glass-card rounded-2xl p-5 h-full hover:border-accent/20 transition-colors duration-200">
                  <div
                    className="font-display font-black text-2xl mb-3 font-mono text-blue-gradient"
                  >
                    {step.num}
                  </div>
                  <h3 className="text-text font-bold text-sm leading-snug mb-2 font-display tracking-tight">{step.title}</h3>
                  <p className="text-text-dim text-xs leading-relaxed">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── Case Study Video (deferred YouTube embed) ────────────────────────────────
function CaseStudyVideo({ videoId }: { videoId: string }) {
  const [playing, setPlaying] = useState(false);
  const thumb = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
  const fallback = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
  const [src, setSrc] = useState(thumb);

  if (playing) {
    return (
      <div className="relative w-full aspect-video bg-black">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
          title="Client case study video"
          className="w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label="Play case study video"
      className="relative w-full aspect-video cursor-pointer group block bg-black"
    >
      <img
        src={src}
        onError={() => setSrc(fallback)}
        alt="Case study video thumbnail"
        className="w-full h-full object-cover"
        loading="lazy"
        width="1280"
        height="720"
      />
      <div className="absolute inset-0 flex items-center justify-center bg-base/40 group-hover:bg-base/25 transition-colors duration-200">
        <div
          className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-accent flex items-center justify-center group-hover:scale-110 transition-transform duration-200"
          style={{ boxShadow: '0 0 48px rgba(45,142,255,0.5)' }}
        >
          <Play size={28} fill="white" color="white" className="ml-1" />
        </div>
      </div>
    </button>
  );
}

// ─── WhatsApp Screenshot Card ─────────────────────────────────────────────────
function WhatsAppCard({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const ref = useReveal();
  return (
    <div
      ref={ref}
      className={`reveal relative rounded-2xl overflow-hidden group bg-[#0D0D12] flex items-center justify-center ${className}`}
      style={{ border: '1px solid #25252F' }}
    >
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
        loading="lazy"
      />
      <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/5 pointer-events-none" />
    </div>
  );
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
function Testimonials() {
  const titleRef = useReveal();
  const callumRef = useReveal();
  const videoRef = useReveal();

  return (
    <section className="py-24 px-5">
      <div className="max-w-5xl mx-auto">
        <div ref={titleRef} className="reveal text-center mb-14">
          <p className="text-accent text-[10px] tracking-widest uppercase font-semibold mb-4">Real Results</p>
          <h2 className="font-display text-[clamp(26px,5vw,48px)] font-black tracking-[-0.03em] text-text">
            What The People Are Saying
          </h2>
        </div>

        {/* WhatsApp screenshots + written testimonial in one grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Hero screenshot — full width on mobile, spans 2 rows on desktop */}
          <WhatsAppCard
            src="/images/testimonials/IMG_5980.jpg"
            alt="WhatsApp message from Romesh Ranganathan"
            className="sm:row-span-2 min-h-[340px] sm:min-h-0"
          />
          {/* Three supporting screenshots stacked on the right */}
          <WhatsAppCard
            src="/images/testimonials/IMG_5983.jpg"
            alt="WhatsApp feedback message"
            className="min-h-[180px]"
          />
          <WhatsAppCard
            src="/images/testimonials/IMG_5985.jpg"
            alt="WhatsApp message — MOBO Awards booking"
            className="min-h-[180px]"
          />
          {/* Bottom row: screenshot + written testimonial side by side */}
          <WhatsAppCard
            src="/images/testimonials/IMG_5986.jpg"
            alt="WhatsApp message — set the bar"
            className="min-h-[110px]"
          />
          <div
            ref={callumRef}
            className="reveal rounded-2xl p-5 flex flex-col gap-3 hover:border-accent/25 transition-colors duration-200"
            style={{ backgroundColor: '#16161E', border: '1px solid #25252F' }}
          >
            <div className="flex gap-1">
              {[...Array(5)].map((_, s) => (
                <Star key={s} size={13} fill="#2D8EFF" color="#2D8EFF" />
              ))}
            </div>
            <p className="testimonial-quote text-sm leading-relaxed" style={{ color: '#ffffff' }}>
              "Will really understood what we were trying to achieve with the event. He put together a solid, professional crew we could trust with a high-profile project, delivered super fast, and even threw in a couple of bonus pieces we weren't expecting. The content performed well and we look forward to working with the team again!"
            </p>
            <div className="flex items-center justify-between gap-3 pt-3 mt-auto" style={{ borderTop: '1px solid #25252F' }}>
              <div className="flex items-center gap-3">
                <img
                  src="/images/Screenshot_2026-07-24_at_13.28.17.png"
                  alt="Callum Turner"
                  className="w-9 h-9 rounded-full object-cover"
                  loading="lazy"
                  width="36"
                  height="36"
                />
                <div>
                  <p className="text-white font-semibold text-sm font-display tracking-tight">Callum Turner</p>
                  <p className="text-[#7A7A95] text-xs">Toolroom Records</p>
                </div>
              </div>
              <span className="text-accent text-[11px] font-semibold bg-accent/10 px-3 py-1 rounded-full whitespace-nowrap border border-accent/20">
                High-profile event
              </span>
            </div>
          </div>
        </div>

        {/* Case study video — Andrew, SDS */}
        <div ref={videoRef} className="reveal mt-10 max-w-3xl mx-auto">
          <h3 className="font-display text-[clamp(26px,5vw,46px)] font-black tracking-[-0.03em] text-text text-center mb-6" style={{ textWrap: 'balance' }}>
            How Andrew got his evenings back.
          </h3>
          <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid #25252F' }}>
            <CaseStudyVideo videoId="kjVpS3v7Vg0" />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Comparison Section ───────────────────────────────────────────────────────
function Comparison() {
  const ref = useReveal();
  const calloutRef = useReveal();

  const them = [
    'Deliverables are creative assets, not client enquiries',
    'No reporting, no benchmarks, no accountability to business outcomes',
    'Content produced in isolation with no lead generation infrastructure behind it',
    'Organic-only approach with no paid amplification to accelerate results',
    'No consistent strategy. Content themes and messaging shift each month with no cumulative direction',
  ];
  const us = [
    'One system, one outcome: booked appointments',
    'We\'ll install our client getting system in 7 days, with consistent weekly leads to follow',
    'Live client portal. Every lead tracked in real time',
    'Every lead followed up instantly, automatically',
    'A dedicated team that becomes an extension of yours',
  ];

  return (
    <section className="py-24 px-5" style={{ backgroundColor: '#0E0E12' }}>
      <div ref={ref} className="reveal max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-accent text-[10px] tracking-widest uppercase font-semibold mb-4">Why It's Different</p>
          <h2 className="font-display text-[clamp(26px,5vw,46px)] font-black tracking-[-0.03em] text-text" style={{ textWrap: 'balance' }}>
            Not Another Agency.
            <br />
            <span className="text-blue-gradient">A System With One Job.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Typical Content Agency */}
          <div className="glass-card rounded-2xl p-6 sm:p-7">
            <h3 className="text-text-dim font-display font-bold text-xs tracking-widest uppercase mb-6 flex items-center gap-2">
              <XCircle size={15} className="text-text-dim" />
              Typical Content Agency
            </h3>
            <ul className="space-y-4">
              {them.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <XCircle size={15} className="text-text-dim mt-0.5 flex-shrink-0 opacity-60" />
                  <span className="text-text-muted text-sm leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* London Client Growth System */}
          <div className="blue-card rounded-2xl p-6 sm:p-7">
            <h3 className="text-accent font-display font-bold text-xs tracking-widest uppercase mb-6 flex items-center gap-2">
              <CheckCircle size={15} className="text-accent" />
              London Client Growth System
            </h3>
            <ul className="space-y-4">
              {us.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle size={15} className="text-accent mt-0.5 flex-shrink-0" />
                  <span className="text-text text-sm leading-snug font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Mid-page reinforcement */}
        <div
          ref={calloutRef}
          className="reveal blue-card rounded-2xl px-6 py-5 mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left"
        >
          <p className="text-text font-display font-bold text-base sm:text-lg tracking-tight">
            We'll install our client getting system in{' '}
            <span className="text-accent">7 days, with consistent weekly leads to follow.</span>
          </p>
          <CTAButton size="sm" />
        </div>
      </div>
    </section>
  );
}

// ─── Final CTA / Booking ──────────────────────────────────────────────────────
function BookingSection() {
  const ref = useReveal();

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    document.body.appendChild(script);
    return () => { document.body.removeChild(script); };
  }, []);

  return (
    <section id="booking" className="py-24 px-5">
      <div ref={ref} className="reveal max-w-3xl mx-auto text-center">
        <p className="text-accent text-[10px] tracking-widest uppercase font-semibold mb-4">Book Your Call</p>
        <h2 className="font-display text-[clamp(30px,7vw,60px)] font-black tracking-[-0.03em] text-text mb-4" style={{ textWrap: 'balance' }}>
          Stop Waiting on Referrals.
          <br />
          <span className="text-blue-gradient">Start Getting Booked.</span>
        </h2>
        <p className="text-text-muted text-lg leading-relaxed mb-12 max-w-xl mx-auto" style={{ textWrap: 'balance' }}>
          Book a free 30-minute strategy call. Worst case, you leave with a clear picture of exactly what content to produce and how to turn it into clients. Best case, we do it all for you.
        </p>

        {/* Calendly inline widget */}
        <div
          className="calendly-inline-widget w-full rounded-2xl overflow-hidden"
          data-url="https://calendly.com/williamlondon/30min?hide_landing_page_details=1&hide_gdpr_banner=1&background_color=000000&text_color=ffffff"
          style={{ minWidth: '320px', height: '1180px' }}
        />

      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="border-t border-border py-10 px-5">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
        <div className="flex flex-col items-center sm:items-start gap-2">
          <span className="text-text font-display font-black text-base tracking-tight">nore<span className="text-accent">.</span>london</span>
          <p className="text-text-dim text-xs">info@william.video · London, UK</p>
        </div>
        <a href="https://www.instagram.com/william.ldn" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-text-dim hover:text-accent transition-colors duration-200">
          <Instagram size={18} />
        </a>
      </div>
    </footer>
  );
}

// ─── Sticky Mobile CTA Bar ────────────────────────────────────────────────────
function StickyMobileCTA({ heroVisible, bookingVisible }: { heroVisible: boolean; bookingVisible: boolean }) {
  const show = !heroVisible && !bookingVisible;
  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-50 sm:hidden transition-all duration-300 ${
        show ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0 pointer-events-none'
      }`}
    >
      <div
        className="px-5 py-3"
        style={{ background: 'rgba(8,8,10,0.95)', backdropFilter: 'blur(16px)', borderTop: '1px solid #1E1E26' }}
      >
        <a
          href="#booking"
          className="flex items-center justify-center gap-2 w-full bg-accent text-white font-semibold rounded-full py-4 cta-glow active:scale-[0.98] transition-transform duration-100"
        >
          Book Your Call
          <ArrowRight size={16} strokeWidth={2.5} />
        </a>
      </div>
    </div>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [heroVisible, setHeroVisible] = useState(true);
  const [bookingVisible, setBookingVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sentinel = document.getElementById('hero-sentinel');
    const booking = document.getElementById('booking');
    if (!sentinel || !booking) return;

    const heroObs = new IntersectionObserver(
      ([e]) => setHeroVisible(e.isIntersecting),
      { threshold: 0 }
    );
    const bookingObs = new IntersectionObserver(
      ([e]) => setBookingVisible(e.isIntersecting),
      { threshold: 0.1 }
    );

    heroObs.observe(sentinel);
    bookingObs.observe(booking);
    return () => { heroObs.disconnect(); bookingObs.disconnect(); };
  }, []);

  return (
    <div className="bg-base text-text min-h-screen">
      <Header scrolled={scrolled} />
      <main>
        <div id="hero-sentinel" className="absolute top-[85vh]" aria-hidden />
        <Hero />
        <LogoStrip />
        <VSLSection videoId="Wz-8Di8Y7T4" />
        <ProblemSection />
        <HowItWorks />
        <Testimonials />
        <Comparison />
        <BookingSection />
      </main>
      <Footer />
      <StickyMobileCTA heroVisible={heroVisible} bookingVisible={bookingVisible} />
    </div>
  );
}
