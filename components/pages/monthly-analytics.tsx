"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts"

export function MonthlyAnalytics() {
  const monthlyData = {
    totalWorkingDays: 22,
    presents: 20,
    absents: 2,
    exceptions: 0,
    percentage: 90.9,
    classAverage: 85.5,
    percentile: 78,
  }

  const pieData = [
    { name: "Present", value: monthlyData.presents, fill: "#10b981" },
    { name: "Absent", value: monthlyData.absents, fill: "#ef4444" },
    { name: "Exceptions", value: monthlyData.exceptions, fill: "#f59e0b" },
  ]

  const weeklyBreakdown = [
    { week: "Week 1", present: 5, absent: 0 },
    { week: "Week 2", present: 5, absent: 0 },
    { week: "Week 3", present: 5, absent: 1 },
    { week: "Week 4", present: 5, absent: 1 },
  ]

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Monthly Analytics</h1>
        <p className="text-muted-foreground mt-2">Complete attendance overview for this month</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Working Days</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{monthlyData.totalWorkingDays}</div>
            <p className="text-xs text-muted-foreground mt-1">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Present</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">{monthlyData.presents}</div>
            <p className="text-xs text-muted-foreground mt-1">Days attended</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Absent</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-600">{monthlyData.absents}</div>
            <p className="text-xs text-muted-foreground mt-1">Days missed</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Attendance %</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">{monthlyData.percentage.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground mt-1">Overall</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Attendance Distribution</CardTitle>
            <CardDescription>Present vs Absent breakdown</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Class Comparison</CardTitle>
            <CardDescription>Your attendance vs class average</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium">Your Attendance</span>
                <span className="text-sm font-bold text-blue-600">{monthlyData.percentage.toFixed(1)}%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-3">
                <div className="bg-blue-600 h-3 rounded-full" style={{ width: `${monthlyData.percentage}%` }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium">Class Average</span>
                <span className="text-sm font-bold text-green-600">{monthlyData.classAverage}%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-3">
                <div className="bg-green-600 h-3 rounded-full" style={{ width: `${monthlyData.classAverage}%` }}></div>
              </div>
            </div>

            <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
              <p className="text-sm font-semibold text-blue-900 dark:text-blue-100">Percentile Rank</p>
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mt-2">{monthlyData.percentile}th</p>
              <p className="text-xs text-blue-700 dark:text-blue-300 mt-1">
                You're performing better than {monthlyData.percentile}% of your class
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Weekly Breakdown</CardTitle>
          <CardDescription>Attendance by week</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={weeklyBreakdown}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="week" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="present" fill="#10b981" name="Present" />
              <Bar dataKey="absent" fill="#ef4444" name="Absent" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}
