"use client"

import { BookOpen, CheckCircle2, Clock, MessageSquare } from "lucide-react"
import type { Doubt } from "@/lib/doubts-context"

interface StatsCardsProps {
  doubts: Doubt[]
}

export function StatsCards({ doubts }: StatsCardsProps) {
  const totalDoubts = doubts.length
  const resolved = doubts.filter((d) => d.resolved).length
  const unresolved = doubts.filter((d) => !d.resolved).length
  const totalAnswers = doubts.reduce((sum, d) => sum + d.answers.length, 0)

  const stats = [
    {
      label: "Total Doubts",
      value: totalDoubts,
      icon: BookOpen,
      iconColor: "text-blue-600 dark:text-blue-400",
      bgTint: "bg-blue-50 dark:bg-blue-950/40",
      borderColor: "border-blue-200 dark:border-blue-800",
      iconBg: "bg-blue-100 dark:bg-blue-900/50",
    },
    {
      label: "Resolved",
      value: resolved,
      icon: CheckCircle2,
      iconColor: "text-emerald-600 dark:text-emerald-400",
      bgTint: "bg-emerald-50 dark:bg-emerald-950/40",
      borderColor: "border-emerald-200 dark:border-emerald-800",
      iconBg: "bg-emerald-100 dark:bg-emerald-900/50",
    },
    {
      label: "Unresolved",
      value: unresolved,
      icon: Clock,
      iconColor: "text-amber-600 dark:text-amber-400",
      bgTint: "bg-amber-50 dark:bg-amber-950/40",
      borderColor: "border-amber-200 dark:border-amber-800",
      iconBg: "bg-amber-100 dark:bg-amber-900/50",
    },
    {
      label: "Total Answers",
      value: totalAnswers,
      icon: MessageSquare,
      iconColor: "text-purple-600 dark:text-purple-400",
      bgTint: "bg-purple-50 dark:bg-purple-950/40",
      borderColor: "border-purple-200 dark:border-purple-800",
      iconBg: "bg-purple-100 dark:bg-purple-900/50",
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <div
            key={stat.label}
            className={`rounded-xl border p-5 shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5 ${stat.bgTint} ${stat.borderColor}`}
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-muted-foreground">
                {stat.label}
              </p>
              <div className={`rounded-lg p-2 ${stat.iconBg}`}>
                <Icon className={`h-4 w-4 ${stat.iconColor}`} />
              </div>
            </div>
            <p className="mt-2 text-3xl font-bold text-foreground">
              {stat.value}
            </p>
          </div>
        )
      })}
    </div>
  )
}
