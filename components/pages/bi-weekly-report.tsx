"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { TrendingUp } from "lucide-react"

export function BiWeeklyReport() {
  const biWeeklyStats = {
    totalDays: 10,
    presentDays: 9,
    absentDays: 1,
    percentage: 90,
    riskLevel: "low",
  }

  const getRiskColor = (level: string) => {
    switch (level) {
      case "low":
        return "text-green-600"
      case "medium":
        return "text-yellow-600"
      case "high":
        return "text-red-600"
      default:
        return "text-gray-600"
    }
  }

  const getRiskBgColor = (level: string) => {
    switch (level) {
      case "low":
        return "bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800"
      case "medium":
        return "bg-yellow-50 dark:bg-yellow-950 border-yellow-200 dark:border-yellow-800"
      case "high":
        return "bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800"
      default:
        return "bg-gray-50 dark:bg-gray-950"
    }
  }

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">15-Day Report</h1>
        <p className="text-muted-foreground mt-2">Bi-weekly attendance analysis</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Attendance Percentage</CardTitle>
            <CardDescription>Last 15 days</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-4xl font-bold text-foreground">{biWeeklyStats.percentage}%</div>
            <Progress value={biWeeklyStats.percentage} className="h-3" />
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-green-600">{biWeeklyStats.presentDays}</p>
                <p className="text-xs text-muted-foreground">Present</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-red-600">{biWeeklyStats.absentDays}</p>
                <p className="text-xs text-muted-foreground">Absent</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-blue-600">{biWeeklyStats.totalDays}</p>
                <p className="text-xs text-muted-foreground">Total Days</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Risk Indicator</CardTitle>
            <CardDescription>Attendance status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className={`p-6 rounded-lg border ${getRiskBgColor(biWeeklyStats.riskLevel)}`}>
              <div className="flex items-center gap-3 mb-4">
                <TrendingUp className={`w-6 h-6 ${getRiskColor(biWeeklyStats.riskLevel)}`} />
                <span className={`text-lg font-semibold ${getRiskColor(biWeeklyStats.riskLevel)}`}>
                  {biWeeklyStats.riskLevel === "low" && "Healthy"}
                  {biWeeklyStats.riskLevel === "medium" && "At Risk"}
                  {biWeeklyStats.riskLevel === "high" && "Critical"}
                </span>
              </div>
              <p className="text-sm text-foreground">
                {biWeeklyStats.riskLevel === "low" &&
                  "Your attendance is excellent. Keep maintaining this consistency!"}
                {biWeeklyStats.riskLevel === "medium" &&
                  "Your attendance is below 75%. Improve to maintain eligibility."}
                {biWeeklyStats.riskLevel === "high" && "Your attendance is critical. Immediate action required!"}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Daily Breakdown</CardTitle>
          <CardDescription>Attendance for each day in the last 15 days</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-5 gap-2">
            {Array.from({ length: 15 }).map((_, i) => (
              <div
                key={i}
                className="aspect-square flex items-center justify-center rounded-lg bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-100 font-semibold text-sm"
              >
                {i + 1}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
