import MainLayout from '@/Layouts/MainLayout';
import { AdminSidebar } from './Dashboard';
import { useState } from 'react';

const LOG_TYPES = {
  order:   { label: 'Order',   color: 'text-gold',           bg: 'bg-gold/[0.12]',           border: 'border-gold/25'           },
  auth:    { label: 'Auth',    color: 'text-status-success', bg: 'bg-status-success/[0.12]', border: 'border-status-success/25' },
  error:   { label: 'Error',   color: 'text-status-danger',  bg: 'bg-status-danger/[0.12]',  border: 'border-status-danger/25'  },
  product: { label: 'Product', color: 'text-blue-400',       bg: 'bg-blue-400/[0.12]',       border: 'border-blue-400/25'       },
  system:  { label: 'System',  color: 'text-text-muted',     bg: 'bg-white/[0.06]',          border: 'border-white/10'          },
};

export default function Logs({ logs = [], meta = {} }) {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = logs.filter((log) => {
    const matchType   = filter === 'all' || log.type === filter;
    const matchSearch = !search || log.message.toLowerCase().includes(search.toLowerCase()) || log.actor?.toLowerCase().includes(search.toLowerCase());
    return matchType && matchSearch;
  });

  const counts = Object.keys(LOG_TYPES).reduce((acc, t) => {
    acc[t] = logs.filter((l) => l.type === t).length;
    return acc;
  }, {});

  return (
    <MainLayout title="Activity Logs">
      <div className="grid grid-cols-[220px_1fr] min-h-[calc(100vh-68px)]">
        <AdminSidebar active="logs" />

        <div className="p-10 px-12 overflow-y-auto">
          {/* Header */}
          <h1 className="font-display text-4xl text-text-light mb-2">Activity Logs</h1>
          <p className="text-[10px] tracking-[0.1em] text-text-muted mb-9">
            Full audit trail of system and user events
          </p>

          {/* Summary Cards */}
          <div className="grid grid-cols-5 gap-4 mb-10 max-lg:grid-cols-3">
            {Object.entries(LOG_TYPES).map(([type, cfg]) => (
              <button
                key={type}
                onClick={() => setFilter(filter === type ? 'all' : type)}
                className={`text-left bg-ysl-surface border p-4 transition-all duration-200 ${
                  filter === type ? 'border-gold' : 'border-border-gold hover:border-gold/50'
                }`}
              >
                <p className={`text-[8px] tracking-[0.35em] uppercase mb-2 ${cfg.color}`}>{cfg.label}</p>
                <p className="font-display text-3xl text-text-light">{counts[type] ?? 0}</p>
              </button>
            ))}
          </div>

          {/* Filters & Search */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted text-[11px]">⌕</span>
              <input
                type="text"
                placeholder="Search messages or actors…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-ysl-surface border border-border-gold text-text text-[10px] tracking-[0.05em] pl-8 pr-4 py-2.5 placeholder:text-text-muted focus:outline-none focus:border-gold transition-colors"
              />
            </div>
            <FilterPill active={filter === 'all'} onClick={() => setFilter('all')}>All</FilterPill>
            {Object.entries(LOG_TYPES).map(([type, cfg]) => (
              <FilterPill key={type} active={filter === type} color={cfg.color} onClick={() => setFilter(type)}>
                {cfg.label}
              </FilterPill>
            ))}
          </div>

          {/* Log Table */}
          <div className="bg-ysl-surface border border-border-gold">
            {/* Table Head */}
            <div className="grid grid-cols-[100px_80px_1fr_120px_90px] gap-4 px-6 py-3 border-b border-border-gold">
              {['Timestamp', 'Type', 'Message', 'Actor', 'IP'].map((h) => (
                <span key={h} className="text-[8px] tracking-[0.35em] uppercase text-text-muted">{h}</span>
              ))}
            </div>

            {/* Rows */}
            <div className="divide-y divide-border-subtle">
              {filtered.length === 0 ? (
                <div className="py-16 text-center">
                  <p className="text-[10px] tracking-[0.2em] text-text-muted uppercase">No logs found</p>
                </div>
              ) : (
                filtered.map((log) => <LogRow key={log.id} log={log} />)
              )}
            </div>

            {/* Footer */}
            {filtered.length > 0 && (
              <div className="px-6 py-3 border-t border-border-gold flex justify-between items-center">
                <span className="text-[9px] tracking-[0.1em] text-text-muted">
                  Showing {filtered.length} of {logs.length} entries
                </span>
                {meta.hasMore && (
                  <button className="text-[9px] tracking-[0.2em] uppercase text-gold hover:text-text-light transition-colors">
                    Load more ↓
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

function LogRow({ log }) {
  const cfg = LOG_TYPES[log.type] ?? LOG_TYPES.system;
  const date = new Date(log.timestamp);
  const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  const timeStr = date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });

  return (
    <div className="grid grid-cols-[100px_80px_1fr_120px_90px] gap-4 px-6 py-3.5 items-start hover:bg-white/[0.02] transition-colors group">
      {/* Timestamp */}
      <div>
        <p className="text-[9px] text-text tracking-[0.05em]">{dateStr}</p>
        <p className="text-[8px] text-text-muted mt-0.5">{timeStr}</p>
      </div>

      {/* Type badge */}
      <div>
        <span className={`text-[8px] tracking-[0.2em] uppercase px-2.5 py-1 border ${cfg.bg} ${cfg.color} ${cfg.border}`}>
          {cfg.label}
        </span>
      </div>

      {/* Message */}
      <p className="text-[10px] text-text leading-relaxed">{log.message}</p>

      {/* Actor */}
      <p className="text-[9px] text-text-muted truncate">{log.actor ?? '—'}</p>

      {/* IP */}
      <p className="text-[9px] text-text-muted font-mono">{log.ip ?? '—'}</p>
    </div>
  );
}

function FilterPill({ active, color = 'text-gold', onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={`text-[8px] tracking-[0.25em] uppercase px-3 py-1.5 border transition-all duration-200 ${
        active
          ? `border-gold bg-gold/[0.1] text-gold`
          : `border-border-gold text-text-muted hover:border-gold/50 hover:text-text`
      }`}
    >
      {children}
    </button>
  );
}
