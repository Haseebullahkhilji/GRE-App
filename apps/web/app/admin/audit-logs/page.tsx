import { createClient } from '@/lib/supabase/server'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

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
    VIDEO_PLAYBACK_AUTHORIZED: 'text-blue-600',
    LOGIN: 'text-green-600',
    LOGOUT: 'text-slate-500',
    PAYMENT_APPROVED: 'text-purple-600',
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Audit Logs</h1>
        <p className="text-slate-500 text-sm mt-1">
          Read-only event trail. {count?.toLocaleString()} total events.
        </p>
      </div>

      <div className="rounded-md border bg-white overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50">
              <TableHead>Timestamp</TableHead>
              <TableHead>Action</TableHead>
              <TableHead>Entity</TableHead>
              <TableHead>Entity ID</TableHead>
              <TableHead>User ID</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {logs?.map((log: any) => (
              <TableRow key={log.id} className="font-mono text-xs">
                <TableCell className="text-slate-500 whitespace-nowrap">
                  {new Date(log.created_at).toLocaleString()}
                </TableCell>
                <TableCell>
                  <span className={`font-medium ${actionColors[log.action] || 'text-slate-700'}`}>
                    {log.action}
                  </span>
                </TableCell>
                <TableCell className="text-slate-500">{log.entity_type || '—'}</TableCell>
                <TableCell className="text-slate-400 truncate max-w-[120px]">
                  {log.entity_id ? log.entity_id.substring(0, 8) + '…' : '—'}
                </TableCell>
                <TableCell className="text-slate-400 truncate max-w-[120px]">
                  {log.user_id ? log.user_id.substring(0, 8) + '…' : '—'}
                </TableCell>
              </TableRow>
            ))}
            {(!logs || logs.length === 0) && (
              <TableRow>
                <TableCell colSpan={5} className="h-24 text-center text-slate-500">
                  No audit events recorded yet.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between text-sm text-slate-500">
          <span>Page {page} of {totalPages}</span>
          <div className="flex gap-2">
            {page > 1 && (
              <a href={`?page=${page - 1}`} className="px-3 py-1 border rounded hover:bg-slate-50">Previous</a>
            )}
            {page < totalPages && (
              <a href={`?page=${page + 1}`} className="px-3 py-1 border rounded hover:bg-slate-50">Next</a>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
