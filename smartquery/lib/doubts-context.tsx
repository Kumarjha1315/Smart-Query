"use client"

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react"

export interface Answer {
  id: number
  text: string
  createdAt: string
}

export interface Doubt {
  id: number
  subject: string
  question: string
  tags: string[]
  answers: Answer[]
  resolved: boolean
  createdAt: string
}

interface DoubtsContextType {
  doubts: Doubt[]
  addDoubt: (doubt: Omit<Doubt, "id" | "answers" | "resolved" | "createdAt">) => void
  addAnswer: (doubtId: number, answerText: string) => void
  markResolved: (doubtId: number) => void
}

const DoubtsContext = createContext<DoubtsContextType | undefined>(undefined)

export function DoubtsProvider({ children }: { children: ReactNode }) {
  const [doubts, setDoubts] = useState<Doubt[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    try {
      const saved = localStorage.getItem("doubts")
      if (saved) {
        setDoubts(JSON.parse(saved))
      }
    } catch {
      // ignore parse errors
    }
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("doubts", JSON.stringify(doubts))
    }
  }, [doubts, isLoaded])

  const addDoubt = useCallback(
    (data: Omit<Doubt, "id" | "answers" | "resolved" | "createdAt">) => {
      const newDoubt: Doubt = {
        id: Date.now(),
        subject: data.subject,
        question: data.question,
        tags: data.tags,
        answers: [],
        resolved: false,
        createdAt: new Date().toISOString(),
      }
      setDoubts((prev) => [newDoubt, ...prev])
    },
    []
  )

  const addAnswer = useCallback((doubtId: number, answerText: string) => {
    setDoubts((prev) =>
      prev.map((d) =>
        d.id === doubtId
          ? {
              ...d,
              answers: [
                ...d.answers,
                {
                  id: Date.now(),
                  text: answerText,
                  createdAt: new Date().toISOString(),
                },
              ],
            }
          : d
      )
    )
  }, [])

  const markResolved = useCallback((doubtId: number) => {
    setDoubts((prev) =>
      prev.map((d) => (d.id === doubtId ? { ...d, resolved: true } : d))
    )
  }, [])

  return (
    <DoubtsContext.Provider value={{ doubts, addDoubt, addAnswer, markResolved }}>
      {children}
    </DoubtsContext.Provider>
  )
}

export function useDoubts() {
  const context = useContext(DoubtsContext)
  if (!context) {
    throw new Error("useDoubts must be used within a DoubtsProvider")
  }
  return context
}
