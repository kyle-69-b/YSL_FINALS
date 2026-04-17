import { useState } from 'react';
import MainLayout from '@/Layouts/MainLayout';
import { router, usePage } from '@inertiajs/react';

export default function Checkout({ cartItems, summary, user }) {
  const { errors } = usePage().props;

  const [form, setForm] = useState({
    first_name: user?.name?.split(' ')[0] || '',
    last_name: user?.name?.split(' ').slice(1).join(' ') || '',
    phone: '',
    address: '',
    city: 'Manila',
    region: 'Metro Manila',
    postal_code: '1000',
    country: 'Philippines',
    payment: 'cod',
  });

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handlePaymentSelect = (method) => {
    setForm((prev) => ({ ...prev, payment: method }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    router.post('/checkout/place', form);
  };

  return (
    <MainLayout title="Checkout">
      <div className="py-20 px-[60px] pb-12 border-b border-border-gold">
        <h1 className="font-display text-[clamp(36px,5vw,68px)] font-light text-text-light">
          Checkout
        </h1>
        <p className="text-[11px] tracking-[0.1em] text-text-muted mt-2.5">
          Complete your order
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-[1fr_420px] gap-12 py-12 px-[60px] max-lg:grid-cols-1">
          {/* Left - Forms */}
          <div>
            {/* Shipping */}
            <div className="relative bg-ysl-surface border border-border-gold p-8 mb-6 overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-gold via-gold/20 to-transparent" />
              <h3 className="font-display text-xl text-text-light mb-6 pb-3.5 border-b border-border-gold tracking-[0.06em] font-light">
                Shipping Information
              </h3>

              <div className="grid grid-cols-2 gap-5 mb-5">
                <div>
                  <label className="block text-[9px] tracking-[0.3em] uppercase text-text-muted mb-2">First Name</label>
                  <input
                    type="text"
                    value={form.first_name}
                    onChange={handleChange('first_name')}
                    placeholder="Jean"
                    className="form-focus-glow w-full bg-ysl-surface border border-border-gold text-text px-4 py-3 text-[11px] tracking-[0.06em] outline-none transition-colors rounded-ysl"
                  />
                </div>
                <div>
                  <label className="block text-[9px] tracking-[0.3em] uppercase text-text-muted mb-2">Last Name</label>
                  <input
                    type="text"
                    value={form.last_name}
                    onChange={handleChange('last_name')}
                    placeholder="Laurent"
                    className="form-focus-glow w-full bg-ysl-surface border border-border-gold text-text px-4 py-3 text-[11px] tracking-[0.06em] outline-none transition-colors rounded-ysl"
                  />
                </div>
              </div>

              <div className="mb-5">
                <label className="block text-[9px] tracking-[0.3em] uppercase text-text-muted mb-2">Phone Number</label>
                <input
                  type="text"
                  value={form.phone}
                  onChange={handleChange('phone')}
                  placeholder="+63 9XX XXX XXXX"
                  className="form-focus-glow w-full bg-ysl-surface border border-border-gold text-text px-4 py-3 text-[11px] tracking-[0.06em] outline-none transition-colors rounded-ysl"
                />
              </div>

              <div className="mb-5">
                <label className="block text-[9px] tracking-[0.3em] uppercase text-text-muted mb-2">Address</label>
                <input
                  type="text"
                  value={form.address}
                  onChange={handleChange('address')}
                  placeholder="123 Rue de Rivoli"
                  className="form-focus-glow w-full bg-ysl-surface border border-border-gold text-text px-4 py-3 text-[11px] tracking-[0.06em] outline-none transition-colors rounded-ysl"
                />
              </div>

              <div className="grid grid-cols-2 gap-5 mb-5">
                <div>
                  <label className="block text-[9px] tracking-[0.3em] uppercase text-text-muted mb-2">City</label>
                  <input
                    type="text"
                    value={form.city}
                    onChange={handleChange('city')}
                    placeholder="Manila"
                    className="form-focus-glow w-full bg-ysl-surface border border-border-gold text-text px-4 py-3 text-[11px] tracking-[0.06em] outline-none transition-colors rounded-ysl"
                  />
                </div>
                <div>
                  <label className="block text-[9px] tracking-[0.3em] uppercase text-text-muted mb-2">Province / Region</label>
                  <input
                    type="text"
                    value={form.region}
                    onChange={handleChange('region')}
                    placeholder="Metro Manila"
                    className="form-focus-glow w-full bg-ysl-surface border border-border-gold text-text px-4 py-3 text-[11px] tracking-[0.06em] outline-none transition-colors rounded-ysl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="block text-[9px] tracking-[0.3em] uppercase text-text-muted mb-2">Postal Code</label>
                  <input
                    type="text"
                    value={form.postal_code}
                    onChange={handleChange('postal_code')}
                    placeholder="1000"
                    className="form-focus-glow w-full bg-ysl-surface border border-border-gold text-text px-4 py-3 text-[11px] tracking-[0.06em] outline-none transition-colors rounded-ysl"
                  />
                </div>
                <div>
                  <label className="block text-[9px] tracking-[0.3em] uppercase text-text-muted mb-2">Country</label>
                  <input
                    type="text"
                    value={form.country}
                    onChange={handleChange('country')}
                    className="form-focus-glow w-full bg-ysl-surface border border-border-gold text-text px-4 py-3 text-[11px] tracking-[0.06em] outline-none transition-colors rounded-ysl"
                  />
                </div>
              </div>

              {/* Validation errors */}
              {Object.keys(errors).length > 0 && (
                <div className="mt-4 p-3 bg-status-danger/10 border border-status-danger/25 text-status-danger text-[10px] tracking-[0.06em] rounded-ysl">
                  {Object.values(errors).flat().map((err, i) => (
                    <p key={i}>{err}</p>
                  ))}
                </div>
              )}
            </div>

            {/* Payment */}
            <div className="relative bg-ysl-surface border border-border-gold p-8 overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-gold via-gold/20 to-transparent" />
              <h3 className="font-display text-xl text-text-light mb-6 pb-3.5 border-b border-border-gold tracking-[0.06em] font-light">
                Payment Method
              </h3>

              {/* COD */}
              <button
                type="button"
                onClick={() => handlePaymentSelect('cod')}
                className={`flex items-start gap-3.5 border p-[18px] mb-3 cursor-pointer transition-colors duration-300 w-full text-left ${
                  form.payment === 'cod'
                    ? 'border-gold bg-gold-dim'
                    : 'border-border-gold'
                }`}
              >
                <div className="w-4 h-4 border border-gold rounded-full mt-0.5 flex-shrink-0 relative">
                  {form.payment === 'cod' && (
                    <div className="absolute w-2 h-2 bg-gold rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                  )}
                </div>
                <div>
                  <p className="text-[11px] tracking-[0.08em] text-text-light mb-1">Cash on Delivery</p>
                  <p className="text-[9px] tracking-[0.06em] text-text-muted">
                    Pay when your order arrives at your doorstep
                  </p>
                </div>
              </button>

              {/* Bank Transfer */}
              <button
                type="button"
                onClick={() => handlePaymentSelect('bank')}
                className={`flex items-start gap-3.5 border p-[18px] mb-3 cursor-pointer transition-colors duration-300 w-full text-left ${
                  form.payment === 'bank'
                    ? 'border-gold bg-gold-dim'
                    : 'border-border-gold'
                }`}
              >
                <div className="w-4 h-4 border border-gold rounded-full mt-0.5 flex-shrink-0 relative">
                  {form.payment === 'bank' && (
                    <div className="absolute w-2 h-2 bg-gold rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                  )}
                </div>
                <div>
                  <p className="text-[11px] tracking-[0.08em] text-text-light mb-1">Bank Transfer</p>
                  <p className="text-[9px] tracking-[0.06em] text-text-muted">
                    Transfer to BDO / BPI / UnionBank — send receipt after payment
                  </p>
                </div>
              </button>

              {form.payment === 'bank' && (
                <div className="bg-ysl-surface border border-border-gold p-4 mt-2 text-[10px] leading-relaxed text-text-muted">
                  BDO: 0123-4567-890 · Jean Laurent<br />
                  BPI: 9876-5432 · YSL Beauté PH<br />
                  <span className="text-status-warn">Send screenshot to orders@yslbeaute.ph</span>
                </div>
              )}
            </div>
          </div>

          {/* Right - Order Summary */}
          <div className="bg-ysl-surface border border-border-gold p-8 sticky top-[88px]">
            <div className="h-0.5 -mx-8 -mt-8 mb-7 bg-gradient-to-r from-gold via-gold/20 to-transparent" />
            <h3 className="font-display text-[22px] text-text-light mb-6 pb-3.5 border-b border-border-gold">
              Order Summary
            </h3>

            {cartItems.map((item) => (
              <div key={item.key} className="flex justify-between items-center py-3 border-b border-border-subtle text-[11px] tracking-[0.08em]">
                <span className="text-text-muted uppercase text-[9px] tracking-[0.2em]">
                  {item.name} {item.ml}ml ×{item.qty}
                </span>
                <span>₱{(item.price * item.qty).toLocaleString()}</span>
              </div>
            ))}

            <div className="flex justify-between items-center py-3 border-b border-border-subtle text-[11px] tracking-[0.08em]">
              <span className="text-text-muted uppercase text-[9px] tracking-[0.2em]">Subtotal</span>
              <span>₱{summary.subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-border-subtle text-[11px] tracking-[0.08em]">
              <span className="text-text-muted uppercase text-[9px] tracking-[0.2em]">Shipping</span>
              <span>{summary.shipping === 0 ? 'Free' : `₱${summary.shipping}`}</span>
            </div>
            <div className="flex justify-between items-center pt-4 font-display text-[22px] text-text-light">
              <span>Total</span>
              <span>₱{summary.total.toLocaleString()}</span>
            </div>

            <button
              type="submit"
              className="w-full bg-gold text-ysl-black font-body text-[9px] font-medium tracking-[0.28em] uppercase py-3.5 mt-6 hover:-translate-y-px hover:shadow-[0_8px_24px_rgba(201,168,76,0.25)] transition-all duration-300"
            >
              Place Order
            </button>
            <p className="text-[9px] tracking-[0.06em] text-text-muted text-center mt-3">
              By placing your order you agree to our Terms & Conditions
            </p>
          </div>
        </div>
      </form>
    </MainLayout>
  );
}
