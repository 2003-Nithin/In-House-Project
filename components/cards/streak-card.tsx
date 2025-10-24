import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Flame } from "lucide-react"

export function StreakCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Flame className="w-5 h-5 text-orange-500" />
          Attendance Streak
        </CardTitle>
        <CardDescription>Consecutive days of attendance</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-4xl font-bold text-orange-600">12 Days</div>
        <div>
          <div className="flex justify-between mb-2">
            <span className="text-sm font-medium">Progress to 30 days</span>
            <span className="text-sm font-bold">40%</span>
          </div>
          <Progress value={40} className="h-3" />
        </div>
        <p className="text-sm text-muted-foreground">
          Keep up the consistency! 18 more days to reach your next milestone.
        </p>
      </CardContent>
    </Card>
  )
}
