"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertCircle, Bell, Calendar, Info } from "lucide-react"

export function Notifications() {
  const notifications = [
    {
      id: 1,
      type: "alert",
      title: "Low Attendance Warning",
      message: "Your attendance is below 75%. Attend more classes to maintain eligibility.",
      timestamp: "2 hours ago",
      read: false,
    },
    {
      id: 2,
      type: "system",
      title: "System Maintenance",
      message: "Scheduled maintenance on Sunday 2-4 AM. System will be unavailable.",
      timestamp: "1 day ago",
      read: true,
    },
    {
      id: 3,
      type: "holiday",
      title: "Upcoming Holiday",
      message: "Independence Day - No classes scheduled on August 15th.",
      timestamp: "3 days ago",
      read: true,
    },
    {
      id: 4,
      type: "info",
      title: "Attendance Milestone",
      message: "Congratulations! You have achieved 90% attendance this month.",
      timestamp: "5 days ago",
      read: true,
    },
  ]

  const getIcon = (type: string) => {
    switch (type) {
      case "alert":
        return <AlertCircle className="w-5 h-5 text-red-500" />
      case "system":
        return <Bell className="w-5 h-5 text-blue-500" />
      case "holiday":
        return <Calendar className="w-5 h-5 text-orange-500" />
      case "info":
        return <Info className="w-5 h-5 text-green-500" />
      default:
        return <Bell className="w-5 h-5" />
    }
  }

  const getTypeBadge = (type: string) => {
    switch (type) {
      case "alert":
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100">Alert</Badge>
      case "system":
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100">System</Badge>
      case "holiday":
        return <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-100">Holiday</Badge>
      case "info":
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100">Info</Badge>
      default:
        return null
    }
  }

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Notifications</h1>
        <p className="text-muted-foreground mt-2">Stay updated with alerts and announcements</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Notifications</CardTitle>
          <CardDescription>Your recent alerts and messages</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {notifications.map((notif) => (
              <div
                key={notif.id}
                className={`p-4 rounded-lg border transition-colors ${
                  notif.read
                    ? "bg-muted/30 border-border"
                    : "bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className="mt-1">{getIcon(notif.type)}</div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-foreground">{notif.title}</h3>
                      {getTypeBadge(notif.type)}
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{notif.message}</p>
                    <p className="text-xs text-muted-foreground">{notif.timestamp}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
