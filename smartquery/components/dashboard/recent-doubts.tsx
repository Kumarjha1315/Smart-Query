"use client"

import Link from "next/link"
import { formatDistanceToNow } from "date-fns"
import { ArrowRight, MessageSquare } from "lucide-react"
import type { Doubt } from "@/lib/doubts-context"
import { getSubjectColor } from "@/lib/subject-colors"
import { Badge } from "@/components/ui/badge"

interface RecentDoubtsProps {
  doubts: Doubt[]
}

export function RecentDoubts({ doubts }: RecentDoubtsProps) {
  const recentDoubts = doubts.slice(0, 5)

  if (recentDoubts.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-card p-8 text-center shadow-sm">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-muted">
          <MessageSquare className="h-6 w-6 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold text-card-foreground">
          No doubts yet
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Submit your first doubt to get started.
        </p>
        <Link
          href="/submit"
          className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          Submit a doubt
          <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
    )
  }

  return (
    <div className="rounded-xl border border-border bg-card shadow-sm">
      <div className="flex items-center justify-between border-b border-border p-5">
        <h2 className="text-lg font-semibold text-card-foreground">
          Recent Doubts
        </h2>
        <Link
          href="/doubts"
          className="flex items-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          View all
          <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
      <div className="divide-y divide-border">
        {recentDoubts.map((doubt) => (
          <Link
            key={doubt.id}
            href={`/doubts/${doubt.id}`}
            className="flex items-start gap-4 px-5 py-4 transition-colors hover:bg-secondary/50"
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                {(() => {
                  const sc = getSubjectColor(doubt.subject)
                  return (
                    <Badge
                      variant="secondary"
                      className={`shrink-0 text-xs font-semibold border-0 ${sc.bg} ${sc.text}`}
                    >
                      {doubt.subject}
                    </Badge>
                  )
                })()}
                <span
                  className={`inline-flex h-2 w-2 shrink-0 rounded-full ${
                    doubt.resolved ? "bg-success" : "bg-warning"
                  }`}
                />
              </div>
              <p className="mt-1 truncate text-sm font-medium text-card-foreground">
                {doubt.question}
              </p>
              <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MessageSquare className="h-3 w-3" />
                  {doubt.answers.length} {doubt.answers.length === 1 ? "answer" : "answers"}
                </span>
                <span>
                  {formatDistanceToNow(new Date(doubt.createdAt), { addSuffix: true })}
                </span>
              </div>
            </div>
            <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground" />
          </Link>
        ))}
      </div>
    </div>
  )
}
