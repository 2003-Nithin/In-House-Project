"use client"

import { useState } from "react"
import { Sidebar } from "@/components/layout/sidebar"
import { Header } from "@/components/layout/header"
import { HomeOverview } from "@/components/pages/home-overview"
import { DailyTimeline } from "@/components/pages/daily-timeline"
import { WeeklyMetrics } from "@/components/pages/weekly-metrics"
import { BiWeeklyReport } from "@/components/pages/bi-weekly-report"
import { MonthlyAnalytics } from "@/components/pages/monthly-analytics"
import { Profile } from "@/components/pages/profile"
import { Notifications } from "@/components/pages/notifications"

type Page = "home" | "daily" | "weekly" | "biweekly" | "monthly" | "profile" | "notifications"

export default function Dashboard() {
  const [currentPage, setCurrentPage] = useState<Page>("home")
  const [darkMode, setDarkMode] = useState(false)

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomeOverview />
      case "daily":
        return <DailyTimeline />
      case "weekly":
        return <WeeklyMetrics />
      case "biweekly":
        return <BiWeeklyReport />
      case "monthly":
        return <MonthlyAnalytics />
      case "profile":
        return <Profile />
      case "notifications":
        return <Notifications />
      default:
        return <HomeOverview />
    }
  }

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="flex h-screen bg-background text-foreground">
        <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header darkMode={darkMode} onDarkModeToggle={setDarkMode} />
          <main className="flex-1 overflow-auto">{renderPage()}</main>
        </div>
      </div>
    </div>
  )
}
