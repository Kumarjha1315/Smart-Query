"use client"

import { useState } from "react"
import Link from "next/link"
import { formatDistanceToNow } from "date-fns"
import {
  ChevronDown,
  ChevronUp,
  MessageSquare,
  CheckCircle2,
  Clock,
  Send,
  ArrowRight,
} from "lucide-react"
import type { Doubt } from "@/lib/doubts-context"
import { getSubjectColor } from "@/lib/subject-colors"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface DoubtCardProps {
  doubt: Doubt
  onAddAnswer: (doubtId: number, answerText: string) => void
  onMarkResolved: (doubtId: number) => void
}

export function DoubtCard({ doubt, onAddAnswer, onMarkResolved }: DoubtCardProps) {
  const [expanded, setExpanded] = useState(false)
  const [answerText, setAnswerText] = useState("")
  const subjectStyle = getSubjectColor(doubt.subject)

  function handleAddAnswer() {
    if (answerText.trim() === "") return
    onAddAnswer(doubt.id, answerText.trim())
    setAnswerText("")
  }

  return (
    <div className="rounded-xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md">
      {/* Card header */}
      <div className="flex items-start gap-4 p-5">
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className={`text-xs font-semibold ${subjectStyle.bg} ${subjectStyle.text} border-0`}>
              {doubt.subject}
            </Badge>
            {doubt.resolved ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-success/10 px-2 py-0.5 text-xs font-medium text-success">
                <CheckCircle2 className="h-3 w-3" />
                Resolved
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-warning/10 px-2 py-0.5 text-xs font-medium text-warning-foreground">
                <Clock className="h-3 w-3" />
                Unresolved
              </span>
            )}
          </div>

          <p className="mt-2 text-sm font-medium leading-relaxed text-card-foreground">
            {doubt.question}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            {doubt.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded-md bg-primary/5 px-2 py-0.5 text-xs text-primary ring-1 ring-primary/10"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <MessageSquare className="h-3 w-3" />
              {doubt.answers.length} {doubt.answers.length === 1 ? "answer" : "answers"}
            </span>
            <span>
              {formatDistanceToNow(new Date(doubt.createdAt), { addSuffix: true })}
            </span>
          </div>
        </div>

        <div className="flex shrink-0 flex-col items-end gap-2">
          <Link
            href={`/doubts/${doubt.id}`}
            className="flex items-center gap-1 text-xs font-medium text-primary hover:underline"
          >
            Details
            <ArrowRight className="h-3 w-3" />
          </Link>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setExpanded(!expanded)}
            className="gap-1 text-xs text-muted-foreground"
          >
            {expanded ? (
              <>
                Collapse <ChevronUp className="h-3 w-3" />
              </>
            ) : (
              <>
                Expand <ChevronDown className="h-3 w-3" />
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Expanded section */}
      {expanded && (
        <div className="border-t border-border px-5 py-4">
          {/* Answers list */}
          {doubt.answers.length > 0 ? (
            <div className="flex flex-col gap-3">
              <h4 className="text-sm font-semibold text-card-foreground">
                Answers ({doubt.answers.length})
              </h4>
              {doubt.answers.map((answer) => (
                <div
                  key={answer.id}
                  className="rounded-lg bg-secondary/50 px-4 py-3"
                >
                  <p className="text-sm leading-relaxed text-card-foreground">
                    {answer.text}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {formatDistanceToNow(new Date(answer.createdAt), {
                      addSuffix: true,
                    })}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              No answers yet. Be the first to respond!
            </p>
          )}

          {/* Add answer input */}
          <div className="mt-4 flex items-center gap-2">
            <Input
              value={answerText}
              onChange={(e) => setAnswerText(e.target.value)}
              placeholder="Write your answer..."
              onKeyDown={(e) => {
                if (e.key === "Enter") handleAddAnswer()
              }}
            />
            <Button
              size="sm"
              onClick={handleAddAnswer}
              disabled={answerText.trim() === ""}
              className="shrink-0 gap-1"
            >
              <Send className="h-3 w-3" />
              Answer
            </Button>
          </div>

          {/* Resolve button */}
          {!doubt.resolved && (
            <div className="mt-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onMarkResolved(doubt.id)}
                className="gap-1 text-success hover:bg-success/10 hover:text-success"
              >
                <CheckCircle2 className="h-3 w-3" />
                Mark as Resolved
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
