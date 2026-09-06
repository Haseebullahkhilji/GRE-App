import { getVideos, getAvailableLessonsForVideo } from '@/services/videoAdminService'
import { addVideoAction } from './actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'

export default async function VideosPage() {
  const [videos, lessons] = await Promise.all([
    getVideos(),
    getAvailableLessonsForVideo()
  ])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Video Assets</h1>
        <Dialog>
          <DialogTrigger asChild>
            <Button>Map New Video</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Map Provider Video</DialogTitle>
            </DialogHeader>
            <form action={async (f) => { 'use server'; await addVideoAction(f) }} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input id="title" name="title" required placeholder="e.g. Algebra Basics Part 1" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="providerAssetId">Provider Asset ID (VdoCipher/AWS)</Label>
                <Input id="providerAssetId" name="providerAssetId" required placeholder="e.g. 1a2b3c4d5e" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="duration">Duration (seconds)</Label>
                <Input id="duration" name="duration" type="number" defaultValue="0" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lessonId">Link to Lesson (Optional)</Label>
                <select 
                  id="lessonId" 
                  name="lessonId" 
                  className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm"
                >
                  <option value="">None (Standalone Asset)</option>
                  {lessons?.map((l: any) => (
                    <option key={l.id} value={l.id}>
                      {l.sub_courses?.courses?.title} &gt; {l.sub_courses?.title} &gt; {l.title}
                    </option>
                  ))}
                </select>
              </div>
              <Button type="submit" className="w-full">Save Asset Mapping</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="rounded-md border bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Provider Asset ID</TableHead>
              <TableHead>Duration</TableHead>
              <TableHead>Linked Lesson</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {videos?.map((video: any) => (
              <TableRow key={video.id}>
                <TableCell className="font-medium">{video.title}</TableCell>
                <TableCell><code className="bg-slate-100 px-1 py-0.5 rounded text-sm text-pink-600">{video.provider_asset_id}</code></TableCell>
                <TableCell>{Math.floor(video.duration / 60)}m {video.duration % 60}s</TableCell>
                <TableCell className="text-slate-500">
                  {video.lessons && video.lessons.length > 0 
                    ? video.lessons.map((l: any) => l.title).join(', ') 
                    : 'Unlinked'}
                </TableCell>
              </TableRow>
            ))}
            {(!videos || videos.length === 0) && (
              <TableRow>
                <TableCell colSpan={4} className="h-24 text-center text-slate-500">
                  No video assets mapped yet.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
