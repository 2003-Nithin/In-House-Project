import { Card, CardContent } from "@/components/ui/card"
import type { ReactNode } from "react"

interface AttendanceStatusCardProps {
  status: string
  title: string
  time: string
  icon: ReactNode
}

export function AttendanceStatusCard({ status, title, time, icon }: AttendanceStatusCardProps) {
  return (
    <Card className="border-l-4 border-l-blue-500">
      <CardContent className="pt-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">{title}</p>
            <p className="text-2xl font-bold text-foreground mt-2">{time}</p>
          </div>
          <div className="opacity-80">{icon}</div>
        </div>
      </CardContent>
    </Card>
  )
}
