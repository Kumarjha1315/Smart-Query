"use client"

import type { Doubt } from "@/lib/doubts-context"

const SUBJECTS = [
  { name: "SEPM", color: "bg-blue-500" },
  { name: "STO", color: "bg-purple-500" },
  { name: "OS", color: "bg-emerald-500" },
  { name: "BMD", color: "bg-pink-500" },
  { name: "DT", color: "bg-orange-500" },
  { name: "MDM", color: "bg-indigo-500" },
]

interface SubjectBreakdownProps {
  doubts: Doubt[]
}

export function SubjectBreakdown({ doubts }: SubjectBreakdownProps) {
  const subjectCounts = SUBJECTS.map((subject) => ({
    ...subject,
    count: doubts.filter((d) => d.subject === subject.name).length,
  }))

  const maxCount = Math.max(...subjectCounts.map((s) => s.count), 1)

  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-card-foreground">
        By Subject
      </h2>
      <div className="mt-4 flex flex-col gap-3">
        {subjectCounts.map((item) => (
          <div key={item.name}>
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <span className={`inline-block h-2.5 w-2.5 rounded-full ${item.color}`} />
                <span className="font-medium text-card-foreground">{item.name}</span>
              </div>
              <span className="font-semibold text-muted-foreground">
                {item.count}
              </span>
            </div>
            <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-muted">
              <div
                className={`h-full rounded-full transition-all duration-500 ${item.color}`}
                style={{
                  width: `${(item.count / maxCount) * 100}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
