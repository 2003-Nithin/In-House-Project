import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle } from "lucide-react"

export function AlertCard() {
  return (
    <Card className="border-l-4 border-l-yellow-500">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-yellow-600">
          <AlertCircle className="w-5 h-5" />
          Attendance Alert
        </CardTitle>
        <CardDescription>Current status</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-foreground mb-3">
          Your attendance is at 85%. Maintain above 75% for exam eligibility.
        </p>
        <div className="bg-yellow-50 dark:bg-yellow-950 p-3 rounded-lg border border-yellow-200 dark:border-yellow-800">
          <p className="text-xs font-semibold text-yellow-900 dark:text-yellow-100">Recommendation</p>
          <p className="text-xs text-yellow-700 dark:text-yellow-300 mt-1">
            Attend the next 2 classes to improve your percentage.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
