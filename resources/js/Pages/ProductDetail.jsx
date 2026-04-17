import { useState } from 'react';
import MainLayout from '@/Layouts/MainLayout';
import { Link, router } from '@inertiajs/react';
import { getProductImage } from '@/Stores/productImages';

export default function ProductDetail({ product }) {
  const sizes = typeof product.sizes === 'string' ? JSON.parse(product.sizes) : product.sizes;
  const [selectedSize, setSelectedSize] = useState(sizes[0]);
  const [activeTab, setActiveTab] = useState('desc');

  const isOutOfStock = product.stock < 1;
  const isLowStock = product.stock > 0 && product.stock <= 10;
  const stockClass = isOutOfStock
    ? 'bg-status-danger/[0.15] text-status-danger border border-status-danger/25'
    : isLowStock
      ? 'bg-status-warn/[0.15] text-status-warn border border-status-warn/25'
      : 'bg-status-success/[0.15] text-status-success border border-status-success/25';
  const stockLabel = isOutOfStock
    ? 'Out of Stock'
    : isLowStock
      ? `Only ${product.stock} left`
      : 'In Stock';

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    router.post('/cart/add', {
      product_id: product.id,
      ml: selectedSize.ml,
      qty: 1,
      name: product.name,
    }, {
      preserveScroll: true,
    });
  };

  const tabs = [
    {
      id: 'desc',
      title: 'Description',
      content: product.story || product.description,
    },
    {
      id: 'notes',
      title: 'Fragrance Notes',
      content: (
        <div className="flex flex-col">
          {[
            { tier: 'Top', val: product.notes_top },
            { tier: 'Heart', val: product.notes_heart },
            { tier: 'Base', val: product.notes_base },
          ].map((note) => (
            <div
              key={note.tier}
              className="flex items-start gap-4 py-2.5 border-b border-border-subtle last:border-0"
            >
              <span className="text-[8px] tracking-[0.4em] uppercase text-gold min-w-[46px] pt-0.5 flex-shrink-0">
                {note.tier}
              </span>
              <span className="text-[11px] tracking-[0.05em] text-text leading-relaxed">
                {note.val || '—'}
              </span>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: 'details',
      title: 'Details',
      content: (
        <div>
          {[
            ['Concentration', product.concentration],
            ['Fragrance Family', product.family],
            ['Origin', 'Paris, France'],
            ['Longevity', '8–14 Hours'],
            ['Projection', 'Moderate to Strong'],
          ].map(([label, value]) => (
            <div
              key={label}
              className="flex justify-between items-center py-2 border-b border-border-subtle last:border-0 text-[10px] tracking-[0.06em]"
            >
              <span className="text-text-muted uppercase text-[9px] tracking-[0.2em]">{label}</span>
              <span>{value}</span>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: 'ingredients',
      title: 'Ingredients',
      content: (
        <p className="text-[9px] tracking-[0.05em] text-text-muted leading-relaxed">
          {product.ingredients || 'Alcohol Denat., Aqua/Water, Parfum/Fragrance.'}
        </p>
      ),
    },
  ];

  return (
    <MainLayout title={product.name}>
      <div className="overflow-hidden">
        <div className="grid grid-cols-2 h-[calc(100vh-68px)] max-lg:grid-cols-1 max-lg:h-auto">
          {/* Visual Side */}
          <div className="relative h-[calc(100vh-68px)] max-lg:h-[60vh] bg-gradient-to-br from-[#131210] to-[#0a0908] flex items-center justify-center overflow-hidden">
            {/* Radial glow */}
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_60%_70%_at_50%_55%,rgba(201,168,76,0.07)_0%,transparent_65%)]" />

            {/* Diagonal lines */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
              <div
                className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%]"
                style={{
                  background:
                    'repeating-linear-gradient(45deg, transparent, transparent 60px, rgba(201,168,76,0.35) 60px, rgba(201,168,76,0.35) 61px)',
                }}
              />
            </div>

            {/* Corner decorations */}
            <div className="absolute top-6 left-6 w-6 h-6 border-t border-l border-gold/[0.22]" />
            <div className="absolute bottom-6 right-6 w-6 h-6 border-b border-r border-gold/[0.22]" />

            {/* Bottle */}
            <div className="relative z-[2] flex flex-col items-center">
              <div
                className="absolute -bottom-9 left-1/2 -translate-x-1/2 w-[280px] h-[70px] pointer-events-none"
                style={{
                  background: 'radial-gradient(ellipse, rgba(201,168,76,0.28) 0%, transparent 70%)',
                  filter: 'blur(24px)',
                }}
              />
              <img
                src={getProductImage(product.image_key)}
                alt={product.name}
                className="w-[clamp(260px,35vw,420px)] max-h-[65vh] object-contain animate-float-bottle"
                style={{
                  filter:
                    'drop-shadow(0 50px 100px rgba(0,0,0,0.9)) drop-shadow(0 0 60px rgba(0,0,0,0.5))',
                }}
              />
            </div>
          </div>

          {/* Info Side */}
          <div className="h-[calc(100vh-68px)] max-lg:h-auto overflow-y-auto p-9 px-12 max-lg:p-6">
            {/* Breadcrumb */}
            <div className="text-[9px] tracking-[0.28em] uppercase text-text-muted mb-5 flex items-center gap-2">
              <Link href="/" className="hover:text-gold transition-colors">Home</Link>
              <span className="opacity-30">/</span>
              <Link href="/shop" className="hover:text-gold transition-colors">Collection</Link>
              <span className="opacity-30">/</span>
              <span className="text-text">{product.name}</span>
            </div>

            <p className="text-[9px] tracking-[0.5em] uppercase text-gold mb-2">
              {product.concentration}
            </p>
            <h1 className="font-display text-[clamp(38px,4vw,62px)] font-light leading-[0.9] text-[#f5f0e8] mb-1.5">
              {product.name}
            </h1>
            <p className="text-[9px] tracking-[0.25em] uppercase text-text-muted mb-4">
              {product.family} · Pour Homme
            </p>

            <div className="h-px bg-border-gold mb-4" />

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-4">
              <span className="font-display text-[28px] text-gold-light">
                ${selectedSize.price}
              </span>
              <span className="text-[9px] tracking-[0.2em] uppercase text-text-muted">
                PHP · Free shipping over 5000
              </span>
            </div>

            {/* Size Selector */}
            <p className="text-[9px] tracking-[0.3em] uppercase text-text-muted mb-2.5">
              Size
            </p>
            <div className="flex gap-2 flex-wrap mb-4">
              {sizes.map((size, i) => (
                <button
                  key={size.ml}
                  onClick={() => setSelectedSize(size)}
                  className={`border px-4 py-2 font-display text-[13px] cursor-pointer transition-all duration-300 ${
                    selectedSize.ml === size.ml
                      ? 'border-gold text-gold bg-gold-dim'
                      : 'border-border-gold text-text hover:border-gold hover:text-gold hover:bg-gold-dim'
                  }`}
                >
                  {size.ml} ml
                </button>
              ))}
            </div>

            {/* Add to Bag */}
            <button
              disabled={isOutOfStock}
              onClick={handleAddToCart}
              className="atb-slide w-full bg-ysl-black border border-gold/[0.35] text-gold-light font-body text-[9px] font-medium tracking-[0.3em] uppercase py-[15px] cursor-pointer mb-2 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <span>{isOutOfStock ? 'Out of Stock' : 'Add to Bag'}</span>
            </button>

            <button className="w-full bg-transparent border border-border-gold text-text-muted font-body text-[9px] tracking-[0.3em] uppercase py-[11px] cursor-pointer hover:border-gold/25 hover:text-text transition-all duration-300 mb-4">
              ♡ &nbsp;Add to Wishlist
            </button>

            {/* Stock Badge */}
            <div className="mb-6">
              <span className={`text-[8px] tracking-[0.2em] uppercase px-2.5 py-1 ${stockClass}`}>
                {stockLabel}
              </span>
            </div>

            {/* Tabs */}
            <div className="border-t border-border-gold">
              {tabs.map((tab) => (
                <div key={tab.id} className="border-b border-border-gold">
                  <button
                    className="flex justify-between items-center py-3.5 w-full cursor-pointer select-none"
                    onClick={() => setActiveTab(activeTab === tab.id ? '' : tab.id)}
                  >
                    <span className="text-[9px] tracking-[0.35em] uppercase text-text">
                      {tab.title}
                    </span>
                    <span
                      className={`text-base text-gold transition-transform duration-300 leading-none font-light ${
                        activeTab === tab.id ? 'rotate-45' : ''
                      }`}
                    >
                      +
                    </span>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-[400ms] text-[11px] leading-relaxed tracking-[0.05em] text-text-muted ${
                      activeTab === tab.id ? 'max-h-[600px] pb-3.5' : 'max-h-0'
                    }`}
                  >
                    {typeof tab.content === 'string' ? <p>{tab.content}</p> : tab.content}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
