import MainLayout from '@/Layouts/MainLayout';
import { AdminSidebar } from './Dashboard';
import Pagination from '@/Components/Pagination';
import { router } from '@inertiajs/react';

export default function Orders({ orders }) {
  const statusMap = {
    pending:   { label: 'Pending',   cls: 'bg-status-warn/[0.12] text-status-warn border border-status-warn/20' },
    paid:      { label: 'Paid',      cls: 'bg-status-success/[0.12] text-status-success border border-status-success/20' },
    shipped:   { label: 'Shipped',   cls: 'bg-status-info/[0.12] text-status-info border border-status-info/20' },
    completed: { label: 'Completed', cls: 'bg-gold/[0.12] text-gold border border-gold/20' },
    cancelled: { label: 'Cancelled', cls: 'bg-status-danger/[0.12] text-status-danger border border-status-danger/20' },
  };

  const nextStatus = {
    pending: 'paid',
    paid: 'shipped',
    shipped: 'completed',
  };

  const handleStatusChange = (orderId, newStatus) => {
    router.patch(`/admin/orders/${orderId}/status`, { status: newStatus }, { preserveScroll: true });
  };

  return (
    <MainLayout title="Admin Orders">
      <div className="grid grid-cols-[220px_1fr] min-h-[calc(100vh-68px)]">
        <AdminSidebar active="orders" />

        <div className="p-10 px-12 overflow-y-auto">
          <h1 className="font-display text-4xl text-text-light mb-2">Orders</h1>
          <p className="text-[10px] tracking-[0.1em] text-text-muted mb-9">
            View and manage customer orders
          </p>

          <div className="bg-ysl-surface border border-border-gold overflow-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  {['Order #', 'Customer', 'Items', 'Total', 'Payment', 'Status', 'Date', 'Actions'].map((h) => (
                    <th key={h} className="text-[8px] tracking-[0.35em] uppercase text-gold-dark px-4 py-2.5 text-left border-b border-border-gold whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {orders.data.map((order) => {
                  const st = statusMap[order.status] || statusMap.pending;
                  return (
                    <tr key={order.id} className="hover:bg-white/[0.02]">
                      <td className="px-4 py-3.5 text-[10px] text-gold border-b border-border-subtle font-medium">
                        #{order.order_number}
                      </td>
                      <td className="px-4 py-3.5 text-[10px] text-text border-b border-border-subtle">
                        <div className="text-text-light">{order.customer_name}</div>
                        <div className="text-[9px] text-text-muted">{order.email}</div>
                      </td>
                      <td className="px-4 py-3.5 text-[10px] text-text border-b border-border-subtle">
                        {order.items?.length || 0} item(s)
                      </td>
                      <td className="px-4 py-3.5 text-[10px] text-text-light border-b border-border-subtle font-display text-base">
                        ₱{order.total?.toLocaleString()}
                      </td>
                      <td className="px-4 py-3.5 text-[10px] text-text border-b border-border-subtle uppercase tracking-[0.1em]">
                        {order.payment_method === 'cod' ? 'COD' : 'Bank'}
                      </td>
                      <td className="px-4 py-3.5 border-b border-border-subtle">
                        <span className={`inline-block px-3 py-1 text-[8px] tracking-[0.2em] uppercase rounded-sm ${st.cls}`}>
                          {st.label}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-[10px] text-text-muted border-b border-border-subtle">
                        {order.created_at?.split('T')[0]}
                      </td>
                      <td className="px-4 py-3.5 border-b border-border-subtle">
                        <div className="flex gap-2 items-center">
                          {nextStatus[order.status] && (
                            <button
                              onClick={() => handleStatusChange(order.id, nextStatus[order.status])}
                              className="text-[9px] tracking-[0.2em] uppercase text-text-muted px-3 py-1.5 border border-transparent hover:text-gold hover:border-gold/20 transition-colors"
                            >
                              → {nextStatus[order.status]}
                            </button>
                          )}
                          {order.status !== 'cancelled' && order.status !== 'completed' && (
                            <button
                              onClick={() => handleStatusChange(order.id, 'cancelled')}
                              className="text-[9px] tracking-[0.2em] uppercase text-text-muted px-3 py-1.5 border border-transparent hover:text-status-danger hover:border-status-danger/20 transition-colors"
                            >
                              Cancel
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {orders.data.length === 0 && (
            <div className="text-center py-16">
              <p className="font-display text-2xl text-text-muted">No orders yet</p>
            </div>
          )}

          <Pagination links={orders.links} className="mt-6" />
        </div>
      </div>
    </MainLayout>
  );
}
