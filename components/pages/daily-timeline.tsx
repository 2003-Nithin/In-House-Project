"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, AlertCircle, XCircle } from "lucide-react"

export function DailyTimeline() {
  const scanLogs = [
    { time: "09:15 AM", status: "valid", confidence: 98.5, camera: "Main Gate" },
    { time: "01:30 PM", status: "valid", confidence: 97.2, camera: "Classroom A" },
    { time: "03:45 PM", status: "invalid", confidence: 45.3, camera: "Library" },
    { time: "05:20 PM", status: "spoof-detected", confidence: 12.1, camera: "Exit Gate" },
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "valid":
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case "invalid":
        return <AlertCircle className="w-5 h-5 text-yellow-500" />
      case "spoof-detected":
        return <XCircle className="w-5 h-5 text-red-500" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "valid":
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100">Valid</Badge>
      case "invalid":
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100">Invalid</Badge>
      case "spoof-detected":
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100">Spoof Detected</Badge>
      default:
        return null
    }
  }

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Daily Attendance Timeline</h1>
        <p className="text-muted-foreground mt-2">Chronological scan logs for today</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Scan History</CardTitle>
          <CardDescription>All face recognition scans from today</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {scanLogs.map((log, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-4 flex-1">
                  {getStatusIcon(log.status)}
                  <div>
                    <p className="font-semibold text-foreground">{log.time}</p>
                    <p className="text-sm text-muted-foreground">{log.camera}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-sm font-medium text-foreground">{log.confidence}%</p>
                    <p className="text-xs text-muted-foreground">Confidence</p>
                  </div>
                  {getStatusBadge(log.status)}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
