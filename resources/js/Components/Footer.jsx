import { Link } from '@inertiajs/react';

export default function Footer() {
  const socials = [
    { label: 'Instagram', href: 'https://www.instagram.com/yslbeauty' },
    { label: 'Facebook', href: 'https://www.facebook.com/YSLBeauty' },
    { label: 'X', href: 'https://www.x.com/YSLBeauty' },
    { label: 'YouTube', href: 'https://www.youtube.com/@YSLBeauty' },
  ];

  const renderIcon = (label) => {
    if (label === 'Instagram') return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
    if (label === 'Facebook') return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    );
    if (label === 'X') return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
    if (label === 'YouTube') return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.97C5.12 20 12 20 12 20s6.88 0 8.59-.45a2.78 2.78 0 0 0 1.95-1.97A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
        <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
      </svg>
    );
  };

  return (
    <footer className="bg-ysl-black border-t border-border-gold pt-16 px-[60px] pb-8">
      <div className="grid grid-cols-[2fr_1fr_1fr_1fr] gap-12 mb-14">
        {/* Brand Column */}
        <div>
          <Link href="/" className="block mb-5">
            <span className="font-display text-xl text-gold/90 hover:text-gold transition-opacity duration-300">
              YVES SAINT LAURENT
            </span>
          </Link>
          <p className="font-display text-[13px] italic text-text-muted mb-5 leading-relaxed">
            Elegance is not about being noticed,<br />
            it is about being remembered.
          </p>
          <div className="flex gap-3.5 mt-6">
            {socials.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-[34px] h-[34px] border border-border-gold flex items-center justify-center text-text-muted hover:border-gold hover:text-gold hover:bg-gold-dim transition-all duration-300"
              >
                {renderIcon(label)}
              </a>
            ))}
          </div>
        </div>

        {/* Collection */}
        <div>
          <h4 className="text-[8px] tracking-[0.45em] uppercase text-gold mb-5">
            Collection
          </h4>
          <ul className="flex flex-col gap-2.5">
            {['Y Eau de Toilette', 'Y Le Parfum', 'Libre Intense', 'MYSLF'].map((item) => (
              <li key={item}>
                <Link
                  href="/shop"
                  className="text-[10px] tracking-[0.1em] text-text-muted hover:text-text transition-colors duration-300"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Maison */}
        <div>
          <h4 className="text-[8px] tracking-[0.45em] uppercase text-gold mb-5">
            Maison
          </h4>
          <ul className="flex flex-col gap-2.5">
            {['About YSL', 'Sustainability', 'Careers', 'Press'].map((item) => (
              <li key={item}>
                <span className="text-[10px] tracking-[0.1em] text-text-muted hover:text-text cursor-pointer transition-colors duration-300">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <div className="bg-ysl-surface border border-border-gold p-7">
            <h4 className="font-display text-xl text-text-light mb-1.5">
              Newsletter
            </h4>
            <p className="text-[10px] tracking-[0.06em] text-text-muted mb-4">
              Receive exclusive previews & offers
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Email address"
                className="flex-1 bg-ysl-dark border border-border-gold border-r-0 text-text px-4 py-2.5 text-[10px] tracking-[0.06em] outline-none focus:border-gold transition-colors duration-300"
              />
              <button className="bg-gold border-none text-ysl-black px-6 py-2.5 text-[9px] font-medium tracking-[0.25em] uppercase font-body whitespace-nowrap hover:bg-gold-light transition-colors duration-300">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-border-gold mb-7" />

      {/* Bottom */}
      <div className="flex justify-between items-center flex-wrap gap-4">
        <p className="text-[9px] tracking-[0.15em] text-text-faint">
          © {new Date().getFullYear()} YSL Beauté · All rights reserved
        </p>
        <div className="flex gap-6">
          {['Privacy Policy', 'Terms of Service', 'Cookie Settings'].map((item) => (
            <span
              key={item}
              className="text-[9px] tracking-[0.1em] text-text-faint hover:text-text-muted cursor-pointer transition-colors duration-300"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
