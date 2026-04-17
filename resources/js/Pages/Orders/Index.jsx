import MainLayout from '@/Layouts/MainLayout';
import { Link } from '@inertiajs/react';

const STATUS_STYLES = {
  pending:    'text-amber-400    border-amber-400/40    bg-amber-400/10',
  processing: 'text-blue-400     border-blue-400/40     bg-blue-400/10',
  shipped:    'text-sky-300      border-sky-300/40      bg-sky-300/10',
  delivered:  'text-emerald-400  border-emerald-400/40  bg-emerald-400/10',
  cancelled:  'text-red-400      border-red-400/40      bg-red-400/10',
};

export default function Index({ orders }) {
  if (!orders || orders.length === 0) {
    return (
      <MainLayout title="My Orders">
        <div className="py-20 px-[60px] pb-12 border-b border-border-gold">
          <h1 className="font-display text-[clamp(36px,5vw,68px)] font-light text-text-light">
            My Orders
          </h1>
          <p className="text-[11px] tracking-[0.1em] text-text-muted mt-2.5">
            No orders placed yet
          </p>
        </div>
        <div className="text-center py-[120px] px-10">
          <p className="font-display text-5xl text-text-muted mb-5 opacity-30">∅</p>
          <p className="font-display text-3xl text-text-muted mb-3 tracking-[0.05em]">
            No orders yet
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
    <MainLayout title="My Orders">
      <div className="py-20 px-[60px] pb-12 border-b border-border-gold">
        <h1 className="font-display text-[clamp(36px,5vw,68px)] font-light text-text-light">
          My Orders
        </h1>
        <p className="text-[11px] tracking-[0.1em] text-text-muted mt-2.5">
          {orders.length} order{orders.length !== 1 ? 's' : ''}
        </p>
      </div>

      <div className="py-12 px-[60px] flex flex-col gap-5">
        {orders.map((order) => (
          <div key={order.id} className="bg-ysl-surface border border-border-gold p-8">
            <div className="h-0.5 -mx-8 -mt-8 mb-7 bg-gradient-to-r from-gold via-gold/20 to-transparent" />

            {/* Order Header */}
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <p className="font-display text-xl text-text-light tracking-[0.05em]">
                  {order.order_number}
                </p>
                <p className="text-[9px] tracking-[0.2em] uppercase text-text-muted mt-1">
                  {new Date(order.created_at).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>
              <span
                className={`text-[9px] tracking-[0.2em] uppercase px-3 py-1.5 border ${
                  STATUS_STYLES[order.status] ?? STATUS_STYLES.pending
                }`}
              >
                {order.status}
              </span>
            </div>

           {/* Order Items */}
<div className="flex flex-col gap-0 mb-6">
  {order.items.map((item) => (
    <div
      key={item.id}
      className="flex justify-between items-center py-3 border-b border-border-subtle"
    >
      <div>
        <p className="font-display text-base text-text-light">{item.product_name}</p>
        <p className="text-[9px] tracking-[0.18em] uppercase text-text-muted mt-0.5">
          {item.concentration} · {item.ml}ml · Qty: {item.quantity}
        </p>
      </div>
      <span className="font-display text-[18px] text-gold-light whitespace-nowrap">
        ₱{Number(item.total_price).toLocaleString()}
      </span>
    </div>
  ))}
</div>

            {/* Order Footer */}
            <div className="flex justify-between items-center pt-2">
              <Link
                href={`/order/confirmation/${order.id}`}
                className="text-[9px] tracking-[0.22em] uppercase text-text-muted hover:text-gold transition-colors duration-300"
              >
                View Details →
              </Link>
              <div className="flex items-center gap-3">
                <span className="text-[9px] tracking-[0.2em] uppercase text-text-muted">Total</span>
                <span className="font-display text-[22px] text-gold-light">
                  ₱{Number(order.total).toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </MainLayout>
  );
}
