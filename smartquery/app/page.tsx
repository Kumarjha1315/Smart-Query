"use client"

import { useDoubts } from "@/lib/doubts-context"
import { StatsCards } from "@/components/dashboard/stats-cards"
import { RecentDoubts } from "@/components/dashboard/recent-doubts"
import { QuickActions } from "@/components/dashboard/quick-actions"
import { SubjectBreakdown } from "@/components/dashboard/subject-breakdown"
import { GraduationCap, Sparkles } from "lucide-react"

export default function HomePage() {
  const { doubts } = useDoubts()

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      {/* Gradient Hero Header */}
      <div className="relative mb-8 overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 p-8 shadow-lg">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.12),transparent_60%)]" />
        <div className="relative flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
            <GraduationCap className="h-8 w-8 text-white" />
          </div>
          <div>
            <h1 className="flex items-center gap-2 text-3xl font-bold tracking-tight text-white">
              Dashboard
              <Sparkles className="h-6 w-6 text-yellow-300" />
            </h1>
            <p className="mt-1 text-white/80">
              Track and manage your academic doubts in one place.
            </p>
          </div>
        </div>
      </div>

      <StatsCards doubts={doubts} />

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RecentDoubts doubts={doubts} />
        </div>
        <div className="flex flex-col gap-6">
          <QuickActions />
          <SubjectBreakdown doubts={doubts} />
        </div>
      </div>
    </div>
  )
}
