import MainLayout from '@/Layouts/MainLayout';
import { Link } from '@inertiajs/react';

export default function Dashboard({ stats, chartData }) {
  const maxRevenue = Math.max(...chartData.map((d) => d.revenue));

  return (
    <MainLayout title="Admin Dashboard">
      <div className="grid grid-cols-[220px_1fr] min-h-[calc(100vh-68px)]">
        {/* Sidebar */}
        <AdminSidebar active="dashboard" />

        {/* Main */}
        <div className="p-10 px-12 overflow-y-auto">
          <h1 className="font-display text-4xl text-text-light mb-2">Dashboard</h1>
          <p className="text-[10px] tracking-[0.1em] text-text-muted mb-9">
            Overview of your store performance
          </p>

          {/* Stats Grid */}
          <div className="grid grid-cols-4 gap-5 mb-10 max-lg:grid-cols-2">
            <StatCard icon="💰" label="Total Sales" value={`₱${stats.totalSales.toLocaleString()}`} sub="All time" />
            <StatCard icon="📦" label="Total Orders" value={stats.totalOrders} sub={`${stats.pendingOrders} pending`} />
            <StatCard icon="👤" label="Customers" value={stats.totalCustomers} sub="Unique buyers" />
            <StatCard
              icon="⚠️"
              label="Low Stock"
              value={stats.lowStock.length + stats.outOfStock.length}
              sub={`${stats.outOfStock.length} out of stock`}
              subDanger
            />
          </div>

          {/* Revenue Chart */}
          <div className="bg-ysl-surface border border-border-gold p-8 mb-10">
            <h3 className="font-display text-xl text-text-light mb-4">Revenue Trend</h3>
            <div className="flex items-end gap-2 h-[120px] mt-4">
              {chartData.map((d) => (
                <div key={d.month} className="flex-1 flex flex-col items-center gap-1.5">
                  <div
                    className="w-full rounded-t-sm min-h-[4px] transition-all duration-500"
                    style={{
                      height: `${Math.round((d.revenue / maxRevenue) * 100)}%`,
                      background: 'linear-gradient(to top, #8B6F35, #C9A84C)',
                    }}
                  />
                  <span className="text-[8px] text-text-muted tracking-[0.1em]">{d.month}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Low Stock Alert */}
          <div className="bg-ysl-surface border border-border-gold p-6">
            <h3 className="font-display text-lg text-text-light mb-4">Low Stock Alert</h3>
            <div className="flex flex-col gap-2.5">
              {[...stats.lowStock, ...stats.outOfStock].length === 0 ? (
                <p className="text-[10px] text-status-success mt-2">All products well stocked ✓</p>
              ) : (
                [...stats.lowStock, ...stats.outOfStock].map((p) => (
                  <div key={p.id} className="flex justify-between items-center py-2.5 border-b border-border-subtle text-[10px]">
                    <span className="text-text">{p.name}</span>
                    <span
                      className={`text-[8px] tracking-[0.2em] uppercase px-3 py-1 ${
                        p.stock === 0
                          ? 'bg-status-danger/[0.15] text-status-danger border border-status-danger/25'
                          : 'bg-status-warn/[0.15] text-status-warn border border-status-warn/25'
                      }`}
                    >
                      {p.stock === 0 ? 'Out' : `${p.stock} left`}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

function AdminSidebar({ active }) {
  const links = [
    { label: 'Dashboard', href: '/admin/dashboard', key: 'dashboard' },
    { label: 'Products', href: '/admin/products', key: 'products' },
    { label: 'Orders', href: '/admin/orders', key: 'orders' },
    { label: 'Logs', href: '/admin/logs', key: 'logs' }
  ];

  return (
    <div className="bg-ysl-char border-r border-border-gold py-8">
      <div className="mb-8">
        <p className="text-[8px] tracking-[0.4em] uppercase text-gold-dark px-6 mb-3">
          Management
        </p>
        {links.map((link) => (
          <Link
            key={link.key}
            href={link.href}
            className={`flex items-center gap-2.5 px-6 py-2.5 text-[10px] tracking-[0.15em] uppercase border-l-2 transition-colors duration-200 ${
              active === link.key
                ? 'text-gold border-l-gold bg-gold/[0.05]'
                : 'text-text-muted border-l-transparent hover:text-text hover:bg-white/[0.03]'
            }`}
          >
            {link.label}
          </Link>
        ))}
      </div>

      <div>
        <p className="text-[8px] tracking-[0.4em] uppercase text-gold-dark px-6 mb-3">
          Store
        </p>
        <Link
          href="/"
          className="flex items-center gap-2.5 px-6 py-2.5 text-[10px] tracking-[0.15em] uppercase text-text-muted border-l-2 border-l-transparent hover:text-text hover:bg-white/[0.03] transition-colors duration-200"
        >
          ← Back to Store
        </Link>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, sub, subDanger = false }) {
  return (
    <div className="bg-ysl-surface border border-border-gold p-6">
      <span className="text-2xl mb-3 block">{icon}</span>
      <p className="text-[9px] tracking-[0.35em] uppercase text-text-muted mb-3">{label}</p>
      <p className="font-display text-4xl text-text-light mb-1">{value}</p>
      <p className={`text-[9px] tracking-[0.1em] ${subDanger ? 'text-status-danger' : 'text-gold'}`}>
        {sub}
      </p>
    </div>
  );
}

export { AdminSidebar };
