import { Link } from '@inertiajs/react';

export default function CategoryCard({ name, family, count }) {
  return (
    <Link
      href={`/shop?category=${encodeURIComponent(family)}`}
      className="relative overflow-hidden p-12 px-9 bg-gradient-to-br from-ysl-char to-ysl-black border border-border-gold cursor-pointer transition-all duration-[400ms] hover:border-gold hover:-translate-y-1 group"
    >
      {/* Gold gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-gold/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-[400ms]" />

      <h3 className="font-display text-[28px] text-text-light mb-2 relative z-[1]">
        {name}
      </h3>
      <p className="text-[9px] tracking-[0.35em] uppercase text-text-muted relative z-[1]">
        {count} {count === 1 ? 'Fragrance' : 'Fragrances'}
      </p>
      <span className="text-xl text-gold mt-5 block transition-transform duration-300 group-hover:translate-x-1.5 relative z-[1]">
        →
      </span>
    </Link>
  );
}
