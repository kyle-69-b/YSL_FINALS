import { Link, router } from '@inertiajs/react';
import { getProductImage } from '@/Stores/productImages';

export default function ProductCard({ product }) {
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

  const sizes = typeof product.sizes === 'string' ? JSON.parse(product.sizes) : product.sizes;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isOutOfStock) return;

    router.post('/cart/add', {
      product_id: product.id,
      ml: sizes?.[0]?.ml || 100,
      qty: 1,
      name: product.name,
    }, {
      preserveScroll: true,
    });
  };

  return (
    <div className="relative card-hover group">
      <Link href={`/shop/${product.id}`}>
        {/* Image */}
        <div className="relative overflow-hidden bg-gradient-to-br from-[#181410] to-[#0d0c0a] aspect-[3/4] flex items-center justify-center p-7 pb-5">
          {/* Radial glow */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_80%,rgba(201,168,76,0.06)_0%,transparent_70%)] pointer-events-none z-[1]" />

          {/* Corner decorations */}
          <div className="absolute top-2.5 left-2.5 w-5 h-5 border-t border-l border-gold/30" />
          <div className="absolute bottom-2.5 right-2.5 w-5 h-5 border-b border-r border-gold/30" />

          {/* Stock badge */}
          <span className={`absolute top-3 right-3 text-[8px] tracking-[0.2em] uppercase px-2.5 py-1 z-[2] ${stockClass}`}>
            {stockLabel}
          </span>

          {/* Product Image */}
          <img
            src={getProductImage(product.image_key)}
            alt={product.name}
            className="w-full max-w-[150px] h-auto object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)] transition-all duration-[600ms] group-hover:scale-[1.08] group-hover:drop-shadow-[0_28px_56px_rgba(0,0,0,0.65)] relative z-[1]"
            style={{ transitionTimingFunction: 'cubic-bezier(.25,.46,.45,.94)' }}
          />
        </div>

        {/* Info */}
        <div className="pt-4 px-0.5">
          <p className="text-[8px] tracking-[0.35em] uppercase text-gold mb-1">
            {product.concentration}
          </p>
          <h3 className="font-display text-xl font-light text-text-light mb-0.5">
            {product.name}
          </h3>
          <p className="text-[9px] tracking-[0.1em] text-text-muted mb-2.5">
            {product.family}
          </p>
          <p className="font-display text-[19px] text-gold-light">
            ₱{product.base_price}
          </p>
        </div>
      </Link>

      {/* Add to Bag Button */}
      <div className="pt-3.5 px-0.5">
        <button
          disabled={isOutOfStock}
          onClick={handleAddToCart}
          className="atb-slide w-full bg-ysl-black border border-gold/[0.22] text-gold-light font-body text-[8px] font-medium tracking-[0.3em] uppercase py-3 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <span>{isOutOfStock ? 'Out of Stock' : 'Add to Bag'}</span>
        </button>
      </div>
    </div>
  );
}
