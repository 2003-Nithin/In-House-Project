"use client"

import { CheckCircle, Clock, TrendingUp } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AttendanceStatusCard } from "@/components/cards/attendance-status-card"
import { StreakCard } from "@/components/cards/streak-card"
import { AlertCard } from "@/components/cards/alert-card"
import { QuickStatsGrid } from "@/components/cards/quick-stats-grid"

export function HomeOverview() {
  return (
    <div className="p-8 space-y-8">
      {/* Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <AttendanceStatusCard
          status="present"
          title="Today's Status"
          time="09:15 AM"
          icon={<CheckCircle className="w-8 h-8 text-green-500" />}
        />
        <AttendanceStatusCard
          status="time-in"
          title="Time In"
          time="09:15 AM"
          icon={<Clock className="w-8 h-8 text-blue-500" />}
        />
        <AttendanceStatusCard
          status="streak"
          title="Current Streak"
          time="12 Days"
          icon={<TrendingUp className="w-8 h-8 text-orange-500" />}
        />
      </div>

      {/* Streak Progress & Alert */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <StreakCard />
        </div>
        <AlertCard />
      </div>

      {/* Quick Stats */}
      <QuickStatsGrid />

      {/* Class Session Status */}
      <Card>
        <CardHeader>
          <CardTitle>Class Session Status</CardTitle>
          <CardDescription>Today's attendance rules</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-green-50 dark:bg-green-950 p-4 rounded-lg border border-green-200 dark:border-green-800">
              <p className="text-sm font-semibold text-green-900 dark:text-green-100">Full Day</p>
              <p className="text-xs text-green-700 dark:text-green-300 mt-1">Minimum 6 hours required</p>
            </div>
            <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
              <p className="text-sm font-semibold text-blue-900 dark:text-blue-100">Half Day</p>
              <p className="text-xs text-blue-700 dark:text-blue-300 mt-1">Minimum 3 hours required</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
