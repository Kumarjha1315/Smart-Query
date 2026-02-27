"use client"

import { use, useState } from "react"
import { useRouter } from "next/navigation"
import { formatDistanceToNow, format } from "date-fns"
import {
  ArrowLeft,
  MessageSquare,
  CheckCircle2,
  Clock,
  Send,
  Calendar,
  Tag,
} from "lucide-react"
import { useDoubts } from "@/lib/doubts-context"
import { getSubjectColor } from "@/lib/subject-colors"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import Link from "next/link"

export default function DoubtDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const router = useRouter()
  const { doubts, addAnswer, markResolved } = useDoubts()
  const [answerText, setAnswerText] = useState("")

  const doubt = doubts.find((d) => d.id === Number(id))
  const subjectStyle = doubt ? getSubjectColor(doubt.subject) : null

  if (!doubt) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-muted">
          <MessageSquare className="h-7 w-7 text-muted-foreground" />
        </div>
        <h2 className="text-xl font-bold text-foreground">Doubt not found</h2>
        <p className="mt-1 text-muted-foreground">
          This doubt may have been removed or doesn{"'"}t exist.
        </p>
        <Button asChild className="mt-4" variant="outline">
          <Link href="/doubts">Browse All Doubts</Link>
        </Button>
      </div>
    )
  }

  function handleAddAnswer() {
    if (answerText.trim() === "") return
    addAnswer(doubt!.id, answerText.trim())
    setAnswerText("")
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <Link
        href="/doubts"
        className="mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Doubts
      </Link>

      {/* Doubt detail card */}
      <div className="rounded-xl border border-border bg-card shadow-sm">
        <div className="p-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className={`text-xs font-semibold ${subjectStyle?.bg} ${subjectStyle?.text} border-0`}>
              {doubt.subject}
            </Badge>
            {doubt.resolved ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-success/10 px-2.5 py-1 text-xs font-medium text-success">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Resolved
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-warning/10 px-2.5 py-1 text-xs font-medium text-warning-foreground">
                <Clock className="h-3.5 w-3.5" />
                Unresolved
              </span>
            )}
          </div>

          <h1 className="mt-4 text-xl font-bold leading-relaxed text-card-foreground">
            {doubt.question}
          </h1>

          {doubt.tags.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <Tag className="h-3.5 w-3.5 text-muted-foreground" />
              {doubt.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center rounded-md bg-primary/5 px-2 py-0.5 text-xs text-primary ring-1 ring-primary/10"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              {format(new Date(doubt.createdAt), "PPP 'at' p")}
            </span>
            <span className="flex items-center gap-1">
              <MessageSquare className="h-3.5 w-3.5" />
              {doubt.answers.length}{" "}
              {doubt.answers.length === 1 ? "answer" : "answers"}
            </span>
          </div>

          {!doubt.resolved && (
            <div className="mt-5">
              <Button
                variant="outline"
                size="sm"
                onClick={() => markResolved(doubt.id)}
                className="gap-1.5 text-success hover:bg-success/10 hover:text-success"
              >
                <CheckCircle2 className="h-4 w-4" />
                Mark as Resolved
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Answers section */}
      <div className="mt-8">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground">
          <MessageSquare className="h-5 w-5" />
          Answers ({doubt.answers.length})
        </h2>

        {doubt.answers.length === 0 ? (
          <div className="mt-4 rounded-xl border border-border bg-card px-6 py-10 text-center shadow-sm">
            <p className="text-sm text-muted-foreground">
              No answers yet. Be the first to help!
            </p>
          </div>
        ) : (
          <div className="mt-4 flex flex-col gap-3">
            {doubt.answers.map((answer, index) => (
              <div
                key={answer.id}
                className="rounded-xl border border-border bg-card p-5 shadow-sm"
              >
                <div className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                    {index + 1}
                  </span>
                  <span>
                    {formatDistanceToNow(new Date(answer.createdAt), {
                      addSuffix: true,
                    })}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-card-foreground">
                  {answer.text}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Add answer form */}
        <div className="mt-6 rounded-xl border border-border bg-card p-5 shadow-sm">
          <h3 className="mb-3 text-sm font-semibold text-card-foreground">
            Add Your Answer
          </h3>
          <Textarea
            value={answerText}
            onChange={(e) => setAnswerText(e.target.value)}
            placeholder="Write a helpful answer..."
            className="min-h-[100px] resize-none"
          />
          <div className="mt-3 flex items-center justify-between">
            <p className="text-xs text-muted-foreground">
              Press the button or Ctrl+Enter to submit.
            </p>
            <Button
              size="sm"
              onClick={handleAddAnswer}
              disabled={answerText.trim() === ""}
              className="gap-1.5"
            >
              <Send className="h-3.5 w-3.5" />
              Submit Answer
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
