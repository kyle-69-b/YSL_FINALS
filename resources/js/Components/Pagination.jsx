import { Link } from '@inertiajs/react';

export default function Pagination({ links, className = '' }) {
  if (!links || links.length <= 3) return null;

  return (
    <div className={`flex items-center gap-2 justify-center mt-12 ${className}`}>
      {links.map((link, i) => {
        if (!link.url && !link.active) {
          return (
            <span
              key={i}
              className="w-9 h-9 flex items-center justify-center border border-border-gold text-text-muted text-[11px] opacity-40"
              dangerouslySetInnerHTML={{ __html: link.label }}
            />
          );
        }

        return (
          <Link
            key={i}
            href={link.url || '#'}
            preserveScroll
            className={`w-9 h-9 flex items-center justify-center border text-[11px] transition-all duration-300 ${
              link.active
                ? 'border-gold text-gold bg-gold-dim'
                : 'border-border-gold text-text-muted hover:border-gold hover:text-gold hover:bg-gold-dim'
            }`}
            dangerouslySetInnerHTML={{ __html: link.label }}
          />
        );
      })}
    </div>
  );
}
