import { Link } from '@inertiajs/react';

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-screen overflow-hidden flex items-center justify-center bg-[#040404]">
      {/* Video Background */}
      <video
  className="absolute inset-0 w-full h-full object-cover z-0"
  autoPlay
  muted
  loop
  playsInline
>
  <source src="/videos/hero.mp4" type="video/mp4" />  {/* 👈 add this line */}
</video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 z-[1] bg-[rgba(4,4,4,0.58)]" />

      {/* Vignette */}
      <div
        className="absolute inset-0 z-[2] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 110% 100% at 50% 50%, transparent 38%, rgba(4,4,4,0.52) 75%, rgba(4,4,4,0.82) 100%)',
        }}
      />

      {/* Top gold bar */}
      <div
        className="absolute top-0 left-0 right-0 h-px z-[4] opacity-0 animate-hero-bar-in"
        style={{
          background:
            'linear-gradient(to right, transparent 0%, rgba(201,168,76,0) 10%, rgba(201,168,76,0.4) 35%, rgba(201,168,76,0.4) 65%, rgba(201,168,76,0) 90%, transparent 100%)',
          animationDelay: '1.4s',
        }}
      />

      {/* Bottom gold bar */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px z-[4] opacity-0 animate-hero-bar-in"
        style={{
          background:
            'linear-gradient(to right, transparent 0%, rgba(201,168,76,0) 10%, rgba(201,168,76,0.4) 35%, rgba(201,168,76,0.4) 65%, rgba(201,168,76,0) 90%, transparent 100%)',
          animationDelay: '1.6s',
        }}
      />

      {/* Centre Content */}
      <div className="relative z-[3] flex flex-col items-center justify-center text-center px-12 w-full max-w-[860px]">
       {/* Monogram */}
<div
  className="mb-10 opacity-0 animate-hero-monogram"
  style={{ filter: 'drop-shadow(0 0 32px rgba(201,168,76,0.15))' }}
>
  <img
    src="/images/ysl_com_logo.png"
    alt="YSL"
    className="h-[120px] w-auto object-contain"
  />
</div>

        {/* Eyebrow Row */}
        <div
          className="flex items-center gap-5 mb-5 opacity-0 animate-hero-fade-up"
          style={{ animationDelay: '0.9s' }}
        >
          <div className="flex-1 max-w-[80px] h-px gold-gradient-line" />
          <span className="text-[8px] tracking-[0.6em] uppercase text-gold/70 whitespace-nowrap">
            Yves Saint Laurent · Maison de Parfums
          </span>
          <div className="flex-1 max-w-[80px] h-px gold-gradient-line" />
        </div>

        {/* Title */}
        <h1
          className="font-display text-[clamp(58px,8.5vw,118px)] font-light leading-[0.9] tracking-[0.08em] text-[#f5f0e8] mb-7 opacity-0 animate-hero-fade-up"
          style={{ animationDelay: '1.1s' }}
        >

        </h1>

        {/* Divider */}


        {/* Tagline */}
        <p
          className="font-display text-[clamp(13px,1.5vw,18px)] italic font-light tracking-[0.1em] text-[rgba(240,236,227,0.55)] mb-13 opacity-0 animate-hero-fade-up"
          style={{ animationDelay: '1.55s' }}
        >
          A fragrance built for freedom. The new masculine signature.
        </p>

        {/* CTA */}
        <div
          className="flex gap-5 items-center justify-center mt-8 opacity-0 animate-hero-fade-up"
          style={{ animationDelay: '1.75s' }}
        >
          <Link
            href="/shop"
            className="btn-ripple inline-flex items-center justify-center gap-2 font-body text-[9px] font-medium tracking-[0.28em] uppercase bg-gold text-ysl-black px-9 py-3.5 hover:-translate-y-px hover:shadow-[0_8px_24px_rgba(201,168,76,0.25)] transition-all duration-300"
          >
            Discover Now
          </Link>
          <Link
            href="/shop"
            className="btn-ripple inline-flex items-center justify-center gap-2 font-body text-[9px] font-medium tracking-[0.28em] uppercase bg-transparent border border-gold/[0.35] text-gold-light px-9 py-3.5 hover:border-gold hover:bg-gold-dim transition-all duration-300"
          >
            View Collection
          </Link>
        </div>
      </div>

      {/* Scroll Cue */}

    </section>
  );
}
