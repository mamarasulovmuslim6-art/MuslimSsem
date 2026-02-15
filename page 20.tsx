"use client"

import { announcements } from "@/lib/mock-data"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Video } from "lucide-react"

export default function StudentAnnouncementsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="E'lonlar" description="O'qituvchi tomonidan e'lon qilingan xabarlar" />

      <div className="flex flex-col gap-4">
        {announcements.map((ann) => (
          <Card key={ann.id} className="transition-shadow hover:shadow-md overflow-hidden">
            <CardContent className="p-5">
              <div className="flex items-start justify-between gap-3 mb-3">
                <h3 className="font-semibold text-foreground text-base">{ann.title}</h3>
                {ann.videoUrl && (
                  <Badge variant="secondary" className="shrink-0 gap-1">
                    <Video className="h-3 w-3" /> Video
                  </Badge>
                )}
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
