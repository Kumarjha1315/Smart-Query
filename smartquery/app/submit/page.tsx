"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useDoubts } from "@/lib/doubts-context"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { CheckCircle2, ArrowLeft } from "lucide-react"
import Link from "next/link"

const SUBJECTS = [
  "SEPM",
  "STO",
  "OS",
  "BMD",
  "DT",
  "MDM",
]

export default function SubmitDoubtPage() {
  const router = useRouter()
  const { addDoubt } = useDoubts()
  const [subject, setSubject] = useState("")
  const [question, setQuestion] = useState("")
  const [tagsInput, setTagsInput] = useState("")
  const [showSuccess, setShowSuccess] = useState(false)

  const isValid = subject.trim() !== "" && question.trim() !== ""

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!isValid) return

    const tags = tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter((t) => t.length > 0)

    addDoubt({ subject, question: question.trim(), tags })

    setSubject("")
    setQuestion("")
    setTagsInput("")
    setShowSuccess(true)

    setTimeout(() => {
      setShowSuccess(false)
    }, 3000)
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Dashboard
      </Link>

      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Submit a Doubt
        </h1>
        <p className="mt-1 text-muted-foreground">
          Describe your question clearly so others can help you.
        </p>
      </div>

      {showSuccess && (
        <div className="mb-6 flex items-center gap-3 rounded-lg border border-success/20 bg-success/10 px-4 py-3">
          <CheckCircle2 className="h-5 w-5 text-success" />
          <div>
            <p className="text-sm font-medium text-foreground">
              Doubt submitted successfully!
            </p>
            <button
              onClick={() => router.push("/doubts")}
              className="text-sm text-primary hover:underline"
            >
              View all doubts
            </button>
          </div>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="rounded-xl border border-border bg-card p-6 shadow-sm"
      >
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <Label htmlFor="subject" className="text-sm font-medium text-card-foreground">
              Subject
            </Label>
            <Select value={subject} onValueChange={setSubject}>
              <SelectTrigger id="subject" className="w-full">
                <SelectValue placeholder="Select a subject" />
              </SelectTrigger>
              <SelectContent>
                {SUBJECTS.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="question" className="text-sm font-medium text-card-foreground">
              Your Question
            </Label>
            <Textarea
              id="question"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Describe your doubt in detail..."
              className="min-h-[140px] resize-none"
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="tags" className="text-sm font-medium text-card-foreground">
              Tags
              <span className="ml-1 text-xs font-normal text-muted-foreground">
                (comma-separated, optional)
              </span>
            </Label>
            <Input
              id="tags"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              placeholder="e.g. calculus, integration, limits"
            />
            {tagsInput.trim() && (
              <div className="flex flex-wrap gap-1.5">
                {tagsInput
                  .split(",")
                  .map((t) => t.trim())
                  .filter((t) => t.length > 0)
                  .map((tag, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center rounded-md bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
              </div>
            )}
          </div>

          <div className="flex items-center gap-3 pt-2">
            <Button type="submit" disabled={!isValid} className="gap-2">
              Submit Doubt
            </Button>
            <Button type="button" variant="outline" onClick={() => router.push("/doubts")}>
              Cancel
            </Button>
          </div>
        </div>
      </form>
    </div>
  )
}
