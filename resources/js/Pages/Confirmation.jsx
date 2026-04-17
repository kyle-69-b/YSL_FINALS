import MainLayout from '@/Layouts/MainLayout';
import { Link } from '@inertiajs/react';

export default function Confirmation({ order }) {
  const statusMap = {
    pending: { label: '● Pending', className: 'bg-status-warn/[0.15] text-status-warn border border-status-warn/25' },
    paid: { label: '● Paid', className: 'bg-status-success/[0.15] text-status-success border border-status-success/25' },
    shipped: { label: '● Shipped', className: 'bg-status-info/[0.15] text-status-info border border-status-info/25' },
    completed: { label: '● Completed', className: 'bg-gold/[0.12] text-gold border border-gold/20' },
  };

  const status = statusMap[order.status] || statusMap.pending;

  return (
    <MainLayout title="Order Confirmed">
      <div className="max-w-[640px] mx-auto text-center py-20 px-10">
        {/* Check Icon */}
        <div className="w-[72px] h-[72px] border border-gold rounded-full flex items-center justify-center mx-auto mb-8 text-gold text-[28px]">
          ✓
        </div>

        <p className="font-display text-[13px] tracking-[0.2em] text-gold mb-3">
          ORDER #{order.order_number}
        </p>

        <h1 className="font-display text-[42px] font-light text-text-light mb-4">
          Thank You!
        </h1>

        <p className="text-[11px] leading-relaxed tracking-[0.06em] text-text-muted mb-6">
          Your order has been received and is being prepared with the utmost care.<br />
          You will receive a confirmation once your order is on its way.
        </p>

        {/* Status Pill */}
        <span className={`inline-block px-5 py-1.5 text-[9px] tracking-[0.3em] uppercase my-6 ${status.className}`}>
          {status.label}
        </span>

        {/* Order Summary */}
        <div className="bg-ysl-surface border border-border-gold p-7 my-7 text-left">
          {order.items?.map((item) => (
            <div key={item.id} className="flex justify-between items-center py-3 border-b border-border-subtle text-[11px] tracking-[0.08em]">
              <span className="text-text-muted uppercase text-[9px] tracking-[0.2em]">
                {item.product_name} {item.ml}ml ×{item.quantity}
              </span>
              <span>₱{item.total_price?.toLocaleString()}</span>
            </div>
          ))}

          <div className="flex justify-between items-center py-3 border-b border-border-subtle text-[11px] tracking-[0.08em]">
            <span className="text-text-muted uppercase text-[9px] tracking-[0.2em]">Shipping to</span>
            <span>{order.customer_name}, {order.city}</span>
          </div>

          <div className="flex justify-between items-center py-3 border-b border-border-subtle text-[11px] tracking-[0.08em]">
            <span className="text-text-muted uppercase text-[9px] tracking-[0.2em]">Payment</span>
            <span>{order.payment_method === 'cod' ? 'Cash on Delivery' : 'Bank Transfer'}</span>
          </div>

          <div className="flex justify-between items-center pt-5 font-display text-[22px] text-text-light">
            <span>Total</span>
            <span>₱{order.total?.toLocaleString()}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-4 justify-center mt-8">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 font-body text-[9px] font-medium tracking-[0.28em] uppercase bg-gold text-ysl-black px-9 py-3.5 hover:-translate-y-px hover:shadow-[0_8px_24px_rgba(201,168,76,0.25)] transition-all duration-300"
          >
            Continue Shopping
          </Link>
          <Link
            href="/shop"
            className="inline-flex items-center justify-center gap-2 font-body text-[9px] font-medium tracking-[0.28em] uppercase bg-transparent border border-gold/[0.35] text-gold-light px-9 py-3.5 hover:border-gold hover:bg-gold-dim transition-all duration-300"
          >
            Browse Collection
          </Link>
        </div>
      </div>
    </MainLayout>
  );
}
