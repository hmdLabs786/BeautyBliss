import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useBeautyBliss } from '../../context/BeautyBlissContext';
import type { ActivityEntityType, ActivityLog } from '../../types';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';

export const ActivityLogs: React.FC = () => {
  const { logs } = useBeautyBliss();
  const [actorFilter, setActorFilter] = useState<'All' | ActivityLog['actor']>('All');
  const [entityFilter, setEntityFilter] = useState<'All' | ActivityEntityType>('All');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return logs.filter((log) => {
      if (actorFilter !== 'All' && log.actor !== actorFilter) return false;
      if (entityFilter !== 'All' && log.entityType !== entityFilter) return false;
      if (
        q &&
        !log.action.toLowerCase().includes(q) &&
        !log.details.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [logs, actorFilter, entityFilter, search]);

  return (
    <div className="space-y-6">
      <div className="border-b border-border-subtle pb-5">
        <h1 className="font-editorial text-3xl font-semibold text-text-primary sm:text-4xl">
          Activity Log
        </h1>
        <p className="mt-1 text-sm text-text-muted">
          Chronological audit trail of customer bookings and admin updates.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search actions or details..."
            className="w-full rounded-xl border border-border-subtle bg-white/80 py-2.5 pl-10 pr-4 text-xs focus:border-accent-primary focus:outline-none"
          />
        </div>

        <select
          value={actorFilter}
          onChange={(e) => setActorFilter(e.target.value as 'All' | ActivityLog['actor'])}
          className="rounded-xl border border-border-subtle bg-white/80 px-3.5 py-2.5 text-xs"
        >
          <option value="All">Actor: All</option>
          <option value="Customer">Customer</option>
          <option value="Admin">Admin</option>
          <option value="System">System</option>
        </select>

        <select
          value={entityFilter}
          onChange={(e) => setEntityFilter(e.target.value as 'All' | ActivityEntityType)}
          className="rounded-xl border border-border-subtle bg-white/80 px-3.5 py-2.5 text-xs"
        >
          <option value="All">Entity: All</option>
          <option value="booking">Bookings</option>
          <option value="service">Services</option>
          <option value="staff">Staff</option>
          <option value="settings">Settings</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <Card className="py-12 text-center text-sm text-text-muted">
          No activity log entries match your current filters.
        </Card>
      ) : (
        <Card className="divide-y divide-border-subtle p-0">
          {filtered.map((log) => (
            <div
              key={log.id}
              className="flex flex-col justify-between gap-2 p-4 sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-medium text-text-primary">{log.action}</span>
                  <Badge variant={log.actor === 'Admin' ? 'gold' : 'muted'} className="text-[10px]">
                    {log.actor}
                  </Badge>
                  <Badge variant="default" className="text-[10px]">
                    {log.entityType}
                  </Badge>
                </div>
                <p className="mt-1 text-xs text-text-muted">{log.details}</p>
              </div>
              <span className="shrink-0 font-mono text-[11px] text-text-muted">
                {new Date(log.timestamp).toLocaleString()}
              </span>
            </div>
          ))}
        </Card>
      )}
    </div>
  );
};
