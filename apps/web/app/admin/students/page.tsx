import { getAllStudents } from '@/services/adminStudentService'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import Link from 'next/link'
import { Users, Search, ChevronRight } from 'lucide-react'

export default async function StudentsPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams
  const students = await getAllStudents(q)

  return (
    <div className="space-y-6 font-body">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">Students Directory</h1>
            <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200">
              {students?.length ?? 0} candidates
            </span>
          </div>
          <p className="text-sm text-slate-500 mt-1">
            Browse enrolled GRE candidates, manage access entitlements, and inspect DRM active device sessions.
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <form method="GET" className="flex gap-2 max-w-md">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <Input 
            name="q" 
            defaultValue={q} 
            placeholder="Search candidates by name..." 
            className="pl-9 rounded-lg text-sm bg-white"
          />
        </div>
        <Button type="submit" variant="outline" className="rounded-lg text-sm border-slate-200 hover:bg-slate-50">
          Search
        </Button>
      </form>

      {/* Table Container */}
      <div className="rounded-lg border border-slate-200 bg-white overflow-hidden shadow-none">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50/80 border-b border-slate-200 text-xs text-slate-500 uppercase font-semibold tracking-wider">
              <TableHead className="py-3 px-4">Student Name</TableHead>
              <TableHead className="py-3 px-4">User ID</TableHead>
              <TableHead className="py-3 px-4">Registration Date</TableHead>
              <TableHead className="py-3 px-4 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-slate-100 text-sm">
            {students?.map((student: any) => (
              <TableRow key={student.id} className="hover:bg-slate-50/60 transition-colors">
                <TableCell className="py-3.5 px-4 font-semibold text-slate-900 flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs">
                    {(student.full_name || 'U')[0].toUpperCase()}
                  </div>
                  <span>{student.full_name || '(No name set)'}</span>
                </TableCell>
                <TableCell className="py-3.5 px-4 font-mono text-xs text-slate-400">
                  {student.id.substring(0, 12)}…
                </TableCell>
                <TableCell className="py-3.5 px-4 text-slate-600 text-xs">
                  {new Date(student.created_at).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}
                </TableCell>
                <TableCell className="py-3.5 px-4 text-right">
                  <Link href={`/admin/students/${student.id}`}>
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="rounded-md text-xs font-medium border-slate-200 hover:bg-slate-100 text-slate-700 inline-flex items-center gap-1"
                    >
                      <span>Profile</span>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                    </Button>
                  </Link>
                </TableCell>
              </TableRow>
            ))}
            {(!students || students.length === 0) && (
              <TableRow>
                <TableCell colSpan={4} className="h-28 text-center text-slate-400">
                  No students found matching your query.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
