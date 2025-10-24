"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts"

export function WeeklyMetrics() {
  const weeklyData = [
    { day: "Mon", present: 1, absent: 0, late: 0 },
    { day: "Tue", present: 1, absent: 0, late: 0 },
    { day: "Wed", present: 0, absent: 1, late: 0 },
    { day: "Thu", present: 1, absent: 0, late: 0 },
    { day: "Fri", present: 1, absent: 0, late: 0 },
    { day: "Sat", present: 1, absent: 0, late: 0 },
    { day: "Sun", present: 0, absent: 0, late: 0 },
  ]

  const hoursData = [
    { day: "Mon", hours: 8.5 },
    { day: "Tue", hours: 8.2 },
    { day: "Wed", hours: 0 },
    { day: "Thu", hours: 7.8 },
    { day: "Fri", hours: 8.1 },
    { day: "Sat", hours: 6.5 },
    { day: "Sun", hours: 0 },
  ]

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Weekly Metrics</h1>
        <p className="text-muted-foreground mt-2">7-day attendance pattern analysis</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Days Present</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">5</div>
            <p className="text-xs text-muted-foreground mt-1">Out of 6 working days</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Days Absent</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-600">1</div>
            <p className="text-xs text-muted-foreground mt-1">Wednesday</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Avg Hours/Day</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">7.85</div>
            <p className="text-xs text-muted-foreground mt-1">Hours worked</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Attendance Pattern</CardTitle>
          <CardDescription>Daily presence status this week</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="present" fill="#10b981" name="Present" />
              <Bar dataKey="absent" fill="#ef4444" name="Absent" />
              <Bar dataKey="late" fill="#f59e0b" name="Late" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Hours Worked</CardTitle>
          <CardDescription>Daily hours tracked this week</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={hoursData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="hours" stroke="#3b82f6" strokeWidth={2} dot={{ fill: "#3b82f6" }} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}
