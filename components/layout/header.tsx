"use client"

import { Moon, Sun, Download, LogOut, FileText, Sheet } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"

interface HeaderProps {
  darkMode: boolean
  onDarkModeToggle: (value: boolean) => void
}

export function Header({ darkMode, onDarkModeToggle }: HeaderProps) {
  const handleExportCSV = () => {
    const data = {
      name: "Rahul Kumar",
      rollId: "CSE-2024-001",
      department: "Computer Science & Engineering",
      attendance: "90.9%",
      presentDays: 20,
      absentDays: 2,
      exportDate: new Date().toLocaleDateString(),
    }

    const csv = [
      ["Attendance Report"],
      ["Export Date", data.exportDate],
      [],
      ["Student Information"],
      ["Name", data.name],
      ["Roll ID", data.rollId],
      ["Department", data.department],
      [],
      ["Attendance Summary"],
      ["Attendance Percentage", data.attendance],
      ["Days Present", data.presentDays],
      ["Days Absent", data.absentDays],
    ]
      .map((row) => row.join(","))
      .join("\n")

    const blob = new Blob([csv], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `attendance-report-${new Date().toISOString().split("T")[0]}.csv`
    document.body.appendChild(a)
    a.click()
    window.URL.revokeObjectURL(url)
    document.body.removeChild(a)
  }

  const handleExportPDF = () => {
    const content = `
ATTENDANCE REPORT
Generated on: ${new Date().toLocaleDateString()}

STUDENT INFORMATION
Name: Rahul Kumar
Roll ID: CSE-2024-001
Department: Computer Science & Engineering
Semester: 4th
Section: A

ATTENDANCE SUMMARY
Attendance Percentage: 90.9%
Days Present: 20
Days Absent: 2
Total Working Days: 22
Class Average: 85.5%
Percentile Rank: 78th

NOTES
This is an automated attendance report generated from the AttendanceAI system.
For any discrepancies, please contact the administration office.
    `

    const blob = new Blob([content], { type: "text/plain" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `attendance-report-${new Date().toISOString().split("T")[0]}.txt`
    document.body.appendChild(a)
    a.click()
    window.URL.revokeObjectURL(url)
    document.body.removeChild(a)
  }

  return (
    <header className="bg-card border-b border-border px-8 py-4 flex items-center justify-between">
      <div>
        <h2 className="text-xl font-semibold text-foreground">Welcome back, Rahul</h2>
        <p className="text-sm text-muted-foreground">
          {new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
        </p>
      </div>

      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" onClick={() => onDarkModeToggle(!darkMode)} className="rounded-lg">
          {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="gap-2 bg-transparent">
              <Download className="w-4 h-4" />
              Export
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem onClick={handleExportCSV} className="gap-2 cursor-pointer">
              <Sheet className="w-4 h-4" />
              <span>Export as CSV</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={handleExportPDF} className="gap-2 cursor-pointer">
              <FileText className="w-4 h-4" />
              <span>Export as Text</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="gap-2 cursor-pointer text-muted-foreground">
              <span className="text-xs">PDF export coming soon</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Button variant="outline" size="sm" className="gap-2 bg-transparent">
          <LogOut className="w-4 h-4" />
          Logout
        </Button>
      </div>
    </header>
  )
}
