import { getAllStudents } from '@/services/adminStudentService'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import Link from 'next/link'
import { Users } from 'lucide-react'

export default async function StudentsPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams
  const students = await getAllStudents(q)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Users size={24} /> Students
          </h1>
          <p className="text-slate-500 text-sm mt-1">{students?.length ?? 0} registered accounts.</p>
        </div>
      </div>

      <form method="GET" className="flex gap-2 max-w-sm">
        <Input name="q" defaultValue={q} placeholder="Search by name…" />
        <Button type="submit" variant="outline">Search</Button>
      </form>

      <div className="rounded-md border bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>User ID</TableHead>
              <TableHead>Joined</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {students?.map((student: any) => (
              <TableRow key={student.id}>
                <TableCell className="font-medium">{student.full_name || '(no name)'}</TableCell>
                <TableCell className="font-mono text-xs text-slate-400">{student.id.substring(0, 12)}…</TableCell>
                <TableCell className="text-slate-500 text-sm">
                  {new Date(student.created_at).toLocaleDateString()}
                </TableCell>
                <TableCell className="text-right">
                  <Link href={`/admin/students/${student.id}`}>
                    <Button variant="outline" size="sm">View Profile</Button>
                  </Link>
                </TableCell>
              </TableRow>
            ))}
            {(!students || students.length === 0) && (
              <TableRow>
                <TableCell colSpan={4} className="h-24 text-center text-slate-500">
                  No students found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
