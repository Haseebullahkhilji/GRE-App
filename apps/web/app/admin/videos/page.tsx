import { getVideos, getAvailableLessonsForVideo } from '@/services/videoAdminService'
import { addVideoAction } from './actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Video, Plus, ShieldCheck } from 'lucide-react'

export default async function VideosPage() {
  const [videos, lessons] = await Promise.all([
    getVideos(),
    getAvailableLessonsForVideo()
  ])

  return (
    <div className="space-y-6 font-body">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">DRM Video Assets</h1>
            <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200">
              {videos?.length ?? 0} encrypted streams
            </span>
          </div>
          <p className="text-sm text-slate-500 mt-1">
            Map VdoCipher / DRM provider asset IDs to curriculum lessons with encrypted dynamic watermarking.
          </p>
        </div>

        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-[#2563EB] hover:bg-blue-700 text-white font-medium text-sm rounded-lg flex items-center gap-1.5 shadow-sm">
              <Plus className="w-4 h-4" /> Map New Video
            </Button>
          </DialogTrigger>
          <DialogContent className="rounded-xl">
            <DialogHeader>
              <DialogTitle className="text-lg font-semibold text-slate-900">Map DRM Video Stream</DialogTitle>
            </DialogHeader>
            <form action={async (f) => { 'use server'; await addVideoAction(f) }} className="space-y-4 pt-2">
              <div className="space-y-1.5">
                <Label htmlFor="title" className="text-xs font-semibold text-slate-700">Video Asset Title</Label>
                <Input id="title" name="title" required placeholder="e.g. Rate-Work Formula Masterclass" className="rounded-lg text-sm" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="providerAssetId" className="text-xs font-semibold text-slate-700">Provider Asset ID (VdoCipher/AWS)</Label>
                <Input id="providerAssetId" name="providerAssetId" required placeholder="e.g. 1a2b3c4d5e6f7g8h" className="rounded-lg text-sm font-mono" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="duration" className="text-xs font-semibold text-slate-700">Duration (Seconds)</Label>
                <Input id="duration" name="duration" type="number" defaultValue="900" className="rounded-lg text-sm" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="lessonId" className="text-xs font-semibold text-slate-700">Link to Syllabus Lesson (Optional)</Label>
                <select 
                  id="lessonId" 
                  name="lessonId" 
                  className="flex h-10 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                >
                  <option value="">None (Standalone Asset)</option>
                  {lessons?.map((l: any) => (
                    <option key={l.id} value={l.id}>
                      {l.sub_courses?.courses?.title} &gt; {l.sub_courses?.title} &gt; {l.title}
                    </option>
                  ))}
                </select>
              </div>
              <Button type="submit" className="w-full bg-[#2563EB] hover:bg-blue-700 text-white rounded-lg font-medium">
                Save Asset Mapping
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Table Container */}
      <div className="rounded-lg border border-slate-200 bg-white overflow-hidden shadow-none">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50/80 border-b border-slate-200 text-xs text-slate-500 uppercase font-semibold tracking-wider">
              <TableHead className="py-3 px-4">Asset Title</TableHead>
              <TableHead className="py-3 px-4">Provider Asset ID</TableHead>
              <TableHead className="py-3 px-4">Duration</TableHead>
              <TableHead className="py-3 px-4">Linked Lesson</TableHead>
              <TableHead className="py-3 px-4 text-right">Security</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-slate-100 text-sm">
            {videos?.map((video: any) => (
              <TableRow key={video.id} className="hover:bg-slate-50/60 transition-colors">
                <TableCell className="py-3.5 px-4 font-semibold text-slate-900 flex items-center gap-2">
                  <Video className="w-4 h-4 text-blue-600 shrink-0" />
                  {video.title}
                </TableCell>
                <TableCell className="py-3.5 px-4 font-mono text-xs">
                  <code className="bg-slate-100 px-2 py-0.5 rounded text-blue-800 border border-slate-200 font-bold">
                    {video.provider_asset_id}
                  </code>
                </TableCell>
                <TableCell className="py-3.5 px-4 text-slate-600 text-xs font-mono">
                  {Math.floor(video.duration / 60)}m {video.duration % 60}s
                </TableCell>
                <TableCell className="py-3.5 px-4 text-slate-600">
                  {video.lessons && video.lessons.length > 0 ? (
                    <span className="text-xs bg-slate-100 px-2 py-0.5 rounded text-slate-700 font-medium">
                      {video.lessons.map((l: any) => l.title).join(', ')}
                    </span>
                  ) : (
                    <span className="text-slate-400 italic text-xs">Unlinked</span>
                  )}
                </TableCell>
                <TableCell className="py-3.5 px-4 text-right">
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    <ShieldCheck className="w-3 h-3 text-emerald-600" /> DRM Enforced
                  </span>
                </TableCell>
              </TableRow>
            ))}
            {(!videos || videos.length === 0) && (
              <TableRow>
                <TableCell colSpan={5} className="h-28 text-center text-slate-400">
                  No video assets mapped yet. Click &quot;Map New Video&quot; to link your first stream.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
