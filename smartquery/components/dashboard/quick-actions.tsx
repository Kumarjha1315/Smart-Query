"use client"

import Link from "next/link"
import { Plus, BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"

export function QuickActions() {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-card-foreground">
        Quick Actions
      </h2>
      <div className="mt-4 flex flex-col gap-3">
        <Button asChild className="w-full justify-start gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 shadow-md">
          <Link href="/submit">
            <Plus className="h-4 w-4" />
            Submit New Doubt
          </Link>
        </Button>
        <Button asChild variant="outline" className="w-full justify-start gap-2 border-primary/20 hover:bg-primary/5 hover:text-primary">
          <Link href="/doubts">
            <BookOpen className="h-4 w-4" />
            Browse All Doubts
          </Link>
        </Button>
      </div>
    </div>
  )
}
