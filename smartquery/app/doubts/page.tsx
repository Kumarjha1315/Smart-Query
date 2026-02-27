"use client"

import { useState, useMemo } from "react"
import { useDoubts } from "@/lib/doubts-context"
import { DoubtCard } from "@/components/doubt-card"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Search, BookOpen, Plus } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const SUBJECTS = [
  "All Subjects",
  "SEPM",
  "STO",
  "OS",
  "BMD",
  "DT",
  "MDM",
]

const STATUS_OPTIONS = [
  "All Status",
  "Unresolved",
  "Resolved",
]

export default function DoubtsPage() {
  const { doubts, addAnswer, markResolved } = useDoubts()
  const [subjectFilter, setSubjectFilter] = useState("All Subjects")
  const [statusFilter, setStatusFilter] = useState("All Status")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredDoubts = useMemo(() => {
    return doubts.filter((d) => {
      const matchSubject =
        subjectFilter === "All Subjects" || d.subject === subjectFilter
      const matchStatus =
        statusFilter === "All Status" ||
        (statusFilter === "Resolved" && d.resolved) ||
        (statusFilter === "Unresolved" && !d.resolved)
      const matchSearch =
        searchQuery.trim() === "" ||
        d.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.tags.some((t) =>
          t.toLowerCase().includes(searchQuery.toLowerCase())
        )
      return matchSubject && matchStatus && matchSearch
    })
  }, [doubts, subjectFilter, statusFilter, searchQuery])

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Browse Doubts
          </h1>
          <p className="mt-1 text-muted-foreground">
            {filteredDoubts.length} {filteredDoubts.length === 1 ? "doubt" : "doubts"} found
          </p>
        </div>
        <Button asChild className="gap-2 self-start">
          <Link href="/submit">
            <Plus className="h-4 w-4" />
            New Doubt
          </Link>
        </Button>
      </div>

      {/* Filters */}
      <div className="mt-6 flex flex-col gap-3 rounded-xl border border-border bg-card p-4 shadow-sm sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by question or tag..."
            className="pl-9"
          />
        </div>
        <Select value={subjectFilter} onValueChange={setSubjectFilter}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {SUBJECTS.map((s) => (
              <SelectItem key={s} value={s}>
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-[160px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {STATUS_OPTIONS.map((s) => (
              <SelectItem key={s} value={s}>
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Doubt list */}
      {filteredDoubts.length === 0 ? (
        <div className="mt-12 flex flex-col items-center justify-center rounded-xl border border-border bg-card px-6 py-16 text-center shadow-sm">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-muted">
            <BookOpen className="h-7 w-7 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold text-card-foreground">
            No doubts found
          </h3>
          <p className="mt-1 max-w-sm text-sm text-muted-foreground">
            {doubts.length === 0
              ? "You haven't submitted any doubts yet. Start by submitting your first question."
              : "No doubts match your current filters. Try adjusting your search or filter criteria."}
          </p>
          {doubts.length === 0 && (
            <Button asChild className="mt-4 gap-2">
              <Link href="/submit">
                <Plus className="h-4 w-4" />
                Submit Your First Doubt
              </Link>
            </Button>
          )}
        </div>
      ) : (
        <div className="mt-6 flex flex-col gap-4">
          {filteredDoubts.map((doubt) => (
            <DoubtCard
              key={doubt.id}
              doubt={doubt}
              onAddAnswer={addAnswer}
              onMarkResolved={markResolved}
            />
          ))}
        </div>
      )}
    </div>
  )
}
