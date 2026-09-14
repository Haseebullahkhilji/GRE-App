import { createClient } from '@/lib/supabase/server'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Activity, ShieldAlert, Key, CheckCircle, Clock } from 'lucide-react'

export default async function AuditLogsPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const { page: pageStr } = await searchParams
  const page = Math.max(1, parseInt(pageStr || '1', 10))
  const pageSize = 50
  const from = (page - 1) * pageSize
  const to = from + pageSize - 1

  const supabase = await createClient()
  const { data: logs, count, error } = await supabase
    .from('audit_logs')
    .select('*', { count: 'exact' })
    .order('created_at', { ascending: false })
    .range(from, to)

  const totalPages = Math.ceil((count || 0) / pageSize)

  const actionColors: Record<string, string> = {
    VIDEO_PLAYBACK_AUTHORIZED: 'text-blue-700 bg-blue-50 border border-blue-200',
    LOGIN: 'text-emerald-700 bg-emerald-50 border border-emerald-200',
    LOGOUT: 'text-slate-600 bg-slate-100 border border-slate-200',
    PAYMENT_APPROVED: 'text-purple-700 bg-purple-50 border border-purple-200',
    DEVICE_LIMIT_EXCEEDED: 'text-amber-700 bg-amber-50 border border-amber-200',
  }

  return (
    <div className="space-y-6 font-body">
      {/* Header */}
      <div className="pb-4 border-b border-slate-200">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">Audit Event Trail</h1>
          <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200 font-mono">
            {count?.toLocaleString() ?? 0} events
          </span>
        </div>
        <p className="text-sm text-slate-500 mt-1">
          Immutable forensic telemetry log for security audits, DRM playback sessions, and payment approvals.
        </p>
      </div>

      {/* Table Container */}
      <div className="rounded-lg border border-slate-200 bg-white overflow-hidden shadow-none">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50/80 border-b border-slate-200 text-xs text-slate-500 uppercase font-semibold tracking-wider">
              <TableHead className="py-3 px-4">Timestamp</TableHead>
              <TableHead className="py-3 px-4">Event Action</TableHead>
              <TableHead className="py-3 px-4">Entity Type</TableHead>
              <TableHead className="py-3 px-4">Entity Target ID</TableHead>
              <TableHead className="py-3 px-4">User Session ID</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-slate-100 text-xs font-mono">
            {logs?.map((log: any) => (
              <TableRow key={log.id} className="hover:bg-slate-50/60 transition-colors">
                <TableCell className="py-3 px-4 text-slate-500 whitespace-nowrap">
                  {new Date(log.created_at).toLocaleString()}
                </TableCell>
                <TableCell className="py-3 px-4 font-sans">
                  <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${actionColors[log.action] || 'text-slate-700 bg-slate-100 border border-slate-200'}`}>
                    {log.action}
                  </span>
                </TableCell>
                <TableCell className="py-3 px-4 text-slate-600 font-sans text-xs">
                  {log.entity_type || '—'}
                </TableCell>
                <TableCell className="py-3 px-4 text-slate-400 truncate max-w-[140px]">
                  {log.entity_id ? log.entity_id.substring(0, 10) + '…' : '—'}
                </TableCell>
                <TableCell className="py-3 px-4 text-slate-400 truncate max-w-[140px]">
                  {log.user_id ? log.user_id.substring(0, 10) + '…' : '—'}
                </TableCell>
              </TableRow>
            ))}
            {(!logs || logs.length === 0) && (
              <TableRow>
                <TableCell colSpan={5} className="h-28 text-center text-slate-400 font-sans">
                  No forensic audit events recorded yet.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span>Page {page} of {totalPages} ({count?.toLocaleString()} events)</span>
          <div className="flex gap-2">
            {page > 1 && (
              <a href={`?page=${page - 1}`} className="px-3 py-1.5 border border-slate-200 rounded-lg hover:bg-slate-50 font-medium text-slate-700">
                &larr; Previous
              </a>
            )}
            {page < totalPages && (
              <a href={`?page=${page + 1}`} className="px-3 py-1.5 border border-slate-200 rounded-lg hover:bg-slate-50 font-medium text-slate-700">
                Next &rarr;
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
