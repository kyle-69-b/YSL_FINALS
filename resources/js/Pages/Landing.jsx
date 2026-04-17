import MainLayout from '@/Layouts/MainLayout';
import HeroSection from '@/Components/HeroSection';
import ProductCard from '@/Components/ProductCard';
import CategoryCard from '@/Components/CategoryCard';
import { Link } from '@inertiajs/react';

export default function Landing({ featuredProducts, categories }) {
  return (
    <MainLayout title="Home">
      {/* Hero */}
      <HeroSection />

      {/* Featured Strip */}
      <section className="py-20 px-[60px] bg-ysl-char">
        <div className="flex justify-between items-end mb-13">
          <div>
            <p className="text-[9px] tracking-[0.5em] uppercase text-gold mb-4">
              The Y Universe
            </p>
            <h2 className="font-display text-[clamp(32px,4vw,54px)] font-light leading-[1.05] text-text-light">
              Featured Collection
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center justify-center gap-2 font-body text-[9px] font-medium tracking-[0.28em] uppercase bg-transparent border border-gold/[0.35] text-gold-light px-9 py-3.5 hover:border-gold hover:bg-gold-dim transition-all duration-300"
          >
            Shop All
          </Link>
        </div>

        <div className="grid grid-cols-4 gap-6 max-lg:grid-cols-3 max-md:grid-cols-2">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Divider */}
      <div className="h-px bg-border-gold mx-[60px]" />

      {/* Categories */}
      <section className="py-20 px-[60px] pb-[100px] bg-ysl-black">
        <p className="text-[9px] tracking-[0.5em] uppercase text-gold mb-4">
          Explore by Intensity
        </p>
        <h2 className="font-display text-[clamp(32px,4vw,54px)] font-light leading-[1.05] text-text-light mb-5">
          Find Your Signature
        </h2>
        <p className="text-[11px] leading-relaxed tracking-[0.06em] text-text max-w-xl mb-12">
          Every YSL fragrance tells a different story. From fresh morning bursts to deep evening trails — find the intensity that matches your rhythm.
        </p>

        <div className="grid grid-cols-3 gap-5">
          {categories.map((cat) => (
            <CategoryCard
              key={cat.family}
              name={cat.name}
              family={cat.family}
              count={cat.count}
            />
          ))}
        </div>
      </section>

      {/* Brand Philosophy */}
      <section className="py-24 px-[60px] bg-ysl-char text-center">
        <div className="max-w-2xl mx-auto">
          <div className="w-10 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent mx-auto mb-8" />
          <blockquote className="font-display text-[clamp(24px,3.5vw,42px)] font-light italic leading-[1.3] text-text-light mb-6">
            "Elegance is not about being noticed, it is about being remembered."
          </blockquote>
          <cite className="text-[9px] tracking-[0.4em] uppercase text-gold not-italic">
            — Yves Saint Laurent
          </cite>
          <div className="w-10 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent mx-auto mt-8" />
        </div>
      </section>
    </MainLayout>
  );
}
