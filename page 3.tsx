"use client"

import { useState } from "react"
import { announcements as initialAnnouncements } from "@/lib/mock-data"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Video, Plus, Trash2 } from "lucide-react"
import { toast } from "sonner"
import type { Announcement } from "@/lib/types"

export default function TeacherAnnouncementsPage() {
  const [announcements, setAnnouncements] = useState<Announcement[]>(initialAnnouncements)
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [videoUrl, setVideoUrl] = useState("")

  const handleCreate = () => {
    if (!title.trim() || !content.trim()) {
      toast.error("Sarlavha va matn kiritilishi shart")
      return
    }
    const newAnn: Announcement = {
      id: `ann-${Date.now()}`,
      title: title.trim(),
      content: content.trim(),
      videoUrl: videoUrl.trim() || undefined,
      createdAt: new Date().toISOString().split("T")[0],
      authorId: "admin-1",
    }
    setAnnouncements([newAnn, ...announcements])
    setTitle("")
    setContent("")
    setVideoUrl("")
    setOpen(false)
    toast.success("E'lon muvaffaqiyatli yaratildi!")
  }

  const handleDelete = (id: string) => {
    setAnnouncements(announcements.filter((a) => a.id !== id))
    toast.success("E'lon o'chirildi")
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="E'lonlar"
        description="O'quvchilarga xabar va e'lonlar yuboring"
        actions={
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="gap-2 rounded-xl">
                <Plus className="h-4 w-4" /> {"Yangi e'lon"}
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>{"Yangi e'lon yaratish"}</DialogTitle>
              </DialogHeader>
              <div className="flex flex-col gap-4 mt-4">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="ann-title">Sarlavha</Label>
                  <Input
                    id="ann-title"
                    placeholder="E'lon sarlavhasi"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="rounded-xl"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="ann-content">Matn</Label>
                  <Textarea
                    id="ann-content"
                    placeholder="E'lon matni..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    rows={4}
                    className="rounded-xl"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="ann-video">Video havola (ixtiyoriy)</Label>
                  <Input
                    id="ann-video"
                    placeholder="https://youtube.com/embed/..."
                    value={videoUrl}
                    onChange={(e) => setVideoUrl(e.target.value)}
                    className="rounded-xl"
                  />
                </div>
                <Button onClick={handleCreate} className="rounded-xl">
                  {"E'lon qilish"}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        }
      />

      <div className="flex flex-col gap-4">
        {announcements.map((ann) => (
          <Card key={ann.id} className="transition-shadow hover:shadow-md overflow-hidden">
            <CardContent className="p-5">
              <div className="flex items-start justify-between gap-3 mb-3">
                <h3 className="font-semibold text-foreground text-base">{ann.title}</h3>
                <div className="flex items-center gap-2 shrink-0">
                  {ann.videoUrl && (
                    <Badge variant="secondary" className="gap-1">
                      <Video className="h-3 w-3" /> Video
                    </Badge>
                  )}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground hover:text-destructive"
                    onClick={() => handleDelete(ann.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                    <span className="sr-only">{"O'chirish"}</span>
                  </Button>
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{ann.content}</p>
              {ann.videoUrl && (
                <div className="mt-4 aspect-video rounded-lg overflow-hidden bg-muted">
                  <iframe
                    src={ann.videoUrl}
                    title={ann.title}
                    className="h-full w-full"
                    allowFullScreen
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  />
                </div>
              )}
              <p className="mt-3 text-xs text-muted-foreground">{ann.createdAt}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
