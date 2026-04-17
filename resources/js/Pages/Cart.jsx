import MainLayout from '@/Layouts/MainLayout';
import { Link, router } from '@inertiajs/react';
import { getProductImage } from '@/Stores/productImages';

export default function Cart({ cartItems, summary }) {
  const handleUpdateQty = (key, delta) => {
    const item = cartItems.find((i) => i.key === key);
    if (!item) return;
    const newQty = item.qty + delta;
    if (newQty < 1) {
      handleRemove(key);
      return;
    }
    router.patch('/cart/update', { key, qty: newQty }, { preserveScroll: true });
  };

  const handleSetQty = (key, value) => {
    const qty = parseInt(value) || 1;
    router.patch('/cart/update', { key, qty }, { preserveScroll: true });
  };

  const handleRemove = (key) => {
    router.delete('/cart/remove', { data: { key }, preserveScroll: true });
  };

  if (!cartItems || cartItems.length === 0) {
    return (
      <MainLayout title="Your Bag">
        <div className="py-20 px-[60px] pb-12 border-b border-border-gold">
          <h1 className="font-display text-[clamp(36px,5vw,68px)] font-light text-text-light">
            Your Bag
          </h1>
          <p className="text-[11px] tracking-[0.1em] text-text-muted mt-2.5">
            Your bag is empty
          </p>
        </div>
        <div className="text-center py-[120px] px-10">
          <p className="font-display text-5xl text-text-muted mb-5 opacity-30">∅</p>
          <p className="font-display text-3xl text-text-muted mb-3 tracking-[0.05em]">
            Your bag is empty
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center justify-center gap-2 font-body text-[9px] font-medium tracking-[0.28em] uppercase bg-gold text-ysl-black px-9 py-3.5 hover:-translate-y-px hover:shadow-[0_8px_24px_rgba(201,168,76,0.25)] transition-all duration-300 mt-4"
          >
            Explore Collection
          </Link>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout title="Your Bag">
      <div className="py-20 px-[60px] pb-12 border-b border-border-gold">
        <h1 className="font-display text-[clamp(36px,5vw,68px)] font-light text-text-light">
          Your Bag
        </h1>
        <p className="text-[11px] tracking-[0.1em] text-text-muted mt-2.5">
          {cartItems.reduce((s, i) => s + i.qty, 0)} item(s) in your bag
        </p>
      </div>

      <div className="grid grid-cols-[1fr_380px] gap-12 py-12 px-[60px] items-start max-lg:grid-cols-1">
        {/* Cart Items */}
        <div>
          {cartItems.map((item) => (
            <div
              key={item.key}
              className="grid grid-cols-[80px_1fr_auto_auto] gap-5 items-center py-6 border-b border-border-subtle"
            >
              <img
                src={getProductImage(item.image_key)}
                alt={item.name}
                className="w-20 h-[100px] object-contain bg-ysl-surface p-2 drop-shadow-[0_4px_12px_rgba(0,0,0,0.4)]"
              />
              <div>
                <h3 className="font-display text-lg text-text-light mb-1">{item.name}</h3>
                <p className="text-[9px] tracking-[0.2em] uppercase text-text-muted">
                  {item.conc} · {item.ml}ml
                </p>
                <div className="mt-3">
                  <div className="flex items-center border border-border-gold w-fit">
                    <button
                      onClick={() => handleUpdateQty(item.key, -1)}
                      className="w-9 h-9 bg-transparent border-none text-text text-base flex items-center justify-center hover:text-gold hover:bg-gold-dim transition-all duration-300"
                    >
                      −
                    </button>
                    <input
                      type="text"
                      value={item.qty}
                      onChange={(e) => handleSetQty(item.key, e.target.value)}
                      className="w-10 h-9 bg-ysl-surface border-none border-x border-border-gold text-text text-center text-xs font-body outline-none"
                    />
                    <button
                      onClick={() => handleUpdateQty(item.key, 1)}
                      className="w-9 h-9 bg-transparent border-none text-text text-base flex items-center justify-center hover:text-gold hover:bg-gold-dim transition-all duration-300"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
              <span className="font-display text-[22px] text-gold-light whitespace-nowrap">
                ₱{(item.price * item.qty).toLocaleString()}
              </span>
              <button
                onClick={() => handleRemove(item.key)}
                className="text-text-muted text-lg px-2 hover:text-gold transition-colors"
              >
                ✕
              </button>
            </div>
          ))}

          <Link
            href="/shop"
            className="inline-block mt-5 text-[9px] tracking-[0.22em] uppercase text-text-muted hover:text-gold transition-colors duration-300"
          >
            ← Continue Shopping
          </Link>
        </div>

        {/* Summary */}
        <div className="bg-ysl-surface border border-border-gold p-8 sticky top-[88px]">
          <div className="h-0.5 -mx-8 -mt-8 mb-7 bg-gradient-to-r from-gold via-gold/20 to-transparent" />
          <h3 className="font-display text-[22px] text-text-light mb-5 pb-3.5 border-b border-border-gold tracking-[0.05em]">
            Order Summary
          </h3>

          <div className="flex justify-between items-center py-3 border-b border-border-subtle text-[11px] tracking-[0.08em]">
            <span className="text-text-muted uppercase text-[9px] tracking-[0.2em]">Subtotal</span>
            <span>₱{summary.subtotal.toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center py-3 border-b border-border-subtle text-[11px] tracking-[0.08em]">
            <span className="text-text-muted uppercase text-[9px] tracking-[0.2em]">Shipping</span>
            <span>
              {summary.shipping === 0 ? (
                <span className="text-status-success">Free</span>
              ) : (
                `$${summary.shipping}`
              )}
            </span>
          </div>
          {summary.shipping > 0 && (
            <p className="text-[9px] text-text-muted mb-2 tracking-[0.06em]">
              Free shipping on orders over ₱5000
            </p>
          )}
          <div className="flex justify-between items-center pt-5 font-display text-[22px] text-text-light">
            <span>Total</span>
            <span>₱{summary.total.toLocaleString()}</span>
          </div>

          <Link
            href="/checkout"
            className="block w-full text-center bg-gold text-ysl-black font-body text-[9px] font-medium tracking-[0.28em] uppercase py-3.5 mt-6 hover:-translate-y-px hover:shadow-[0_8px_24px_rgba(201,168,76,0.25)] transition-all duration-300"
          >
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </MainLayout>
  );
}
