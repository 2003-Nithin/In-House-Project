"use client"

import { BarChart3, Calendar, Clock, FileText, Home, Bell, User } from "lucide-react"

interface SidebarProps {
  currentPage: string
  onPageChange: (page: any) => void
}

export function Sidebar({ currentPage, onPageChange }: SidebarProps) {
  const menuItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "daily", label: "Daily Timeline", icon: Clock },
    { id: "weekly", label: "Weekly Metrics", icon: BarChart3 },
    { id: "biweekly", label: "15-Day Report", icon: Calendar },
    { id: "monthly", label: "Monthly Analytics", icon: FileText },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "profile", label: "Profile", icon: User },
  ]

  return (
    <aside className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col">
      <div className="p-6 border-b border-sidebar-border">
        <h1 className="text-2xl font-bold text-sidebar-primary">AttendanceAI</h1>
        <p className="text-sm text-sidebar-foreground/60">Smart Attendance System</p>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = currentPage === item.id
          return (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/50"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          )
        })}
      </nav>

      <div className="p-4 border-t border-sidebar-border">
        <div className="bg-sidebar-accent/20 rounded-lg p-4">
          <p className="text-sm font-semibold text-sidebar-foreground mb-2">Attendance Goal</p>
          <div className="w-full bg-sidebar-border rounded-full h-2">
            <div className="bg-green-500 h-2 rounded-full" style={{ width: "85%" }}></div>
          </div>
          <p className="text-xs text-sidebar-foreground/60 mt-2">85% - Keep it up!</p>
        </div>
      </div>
    </aside>
  )
}
