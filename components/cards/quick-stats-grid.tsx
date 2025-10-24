import { Card, CardContent } from "@/components/ui/card"
import { BookOpen, Users, Clock, Award } from "lucide-react"

export function QuickStatsGrid() {
  const stats = [
    { label: "Total Classes", value: "45", icon: BookOpen, color: "text-blue-500" },
    { label: "Classes Attended", value: "38", icon: Users, color: "text-green-500" },
    { label: "Avg Hours/Day", value: "7.8", icon: Clock, color: "text-purple-500" },
    { label: "Exam Eligible", value: "Yes", icon: Award, color: "text-green-600" },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {stats.map((stat, idx) => {
        const Icon = stat.icon
        return (
          <Card key={idx}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold text-foreground mt-2">{stat.value}</p>
                </div>
                <Icon className={`w-8 h-8 ${stat.color} opacity-60`} />
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
