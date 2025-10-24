"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail, Phone, Edit2 } from "lucide-react"

export function Profile() {
  const studentData = {
    name: "Rahul Kumar",
    rollId: "CSE-2024-001",
    department: "Computer Science & Engineering",
    email: "rahul.kumar@university.edu",
    phone: "+91 98765 43210",
    semester: "4th",
    section: "A",
    facialEmbedding: "/student-face-recognition.jpg",
  }

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Student Profile</h1>
        <p className="text-muted-foreground mt-2">Your personal information and facial data</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Facial Data</CardTitle>
            <CardDescription>Recognition profile</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <img
              src={studentData.facialEmbedding || "/placeholder.svg"}
              alt="Facial embedding"
              className="w-full rounded-lg border border-border"
            />
            <Button className="w-full bg-transparent" variant="outline">
              Update Photo
            </Button>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Personal Information</CardTitle>
                <CardDescription>Your profile details</CardDescription>
              </div>
              <Button size="sm" variant="outline" className="gap-2 bg-transparent">
                <Edit2 className="w-4 h-4" />
                Edit
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-sm font-semibold text-muted-foreground">Full Name</label>
                <p className="text-lg font-medium text-foreground mt-1">{studentData.name}</p>
              </div>
              <div>
                <label className="text-sm font-semibold text-muted-foreground">Roll Number</label>
                <p className="text-lg font-medium text-foreground mt-1">{studentData.rollId}</p>
              </div>
              <div>
                <label className="text-sm font-semibold text-muted-foreground">Department</label>
                <p className="text-lg font-medium text-foreground mt-1">{studentData.department}</p>
              </div>
              <div>
                <label className="text-sm font-semibold text-muted-foreground">Semester</label>
                <p className="text-lg font-medium text-foreground mt-1">{studentData.semester}</p>
              </div>
            </div>

            <div className="border-t border-border pt-6">
              <h3 className="font-semibold text-foreground mb-4">Contact Information</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-medium text-foreground">{studentData.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p className="font-medium text-foreground">{studentData.phone}</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Facial Recognition Status</CardTitle>
          <CardDescription>Your face recognition profile information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-green-50 dark:bg-green-950 p-4 rounded-lg border border-green-200 dark:border-green-800">
              <p className="text-sm font-semibold text-green-900 dark:text-green-100">Status</p>
              <p className="text-lg font-bold text-green-600 dark:text-green-400 mt-2">Active</p>
            </div>
            <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
              <p className="text-sm font-semibold text-blue-900 dark:text-blue-100">Embeddings</p>
              <p className="text-lg font-bold text-blue-600 dark:text-blue-400 mt-2">12 Samples</p>
            </div>
            <div className="bg-purple-50 dark:bg-purple-950 p-4 rounded-lg border border-purple-200 dark:border-purple-800">
              <p className="text-sm font-semibold text-purple-900 dark:text-purple-100">Accuracy</p>
              <p className="text-lg font-bold text-purple-600 dark:text-purple-400 mt-2">98.5%</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
