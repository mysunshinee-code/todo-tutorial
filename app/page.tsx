import Link from "next/link"

import { TodoApp } from "@/components/todo-app"

export default function Page() {
  return (
    <div className="min-h-svh bg-gradient-to-b from-primary/10 via-background to-background">
      <main className="mx-auto flex w-full max-w-md flex-col gap-6 px-4 py-12 sm:pt-20">
        <div className="flex items-baseline justify-between px-1">
          <h1 className="text-3xl font-bold tracking-tight">오늘의 할 일</h1>
          <Link
            href="/help"
            className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
          >
            사용법
          </Link>
        </div>
        <section className="rounded-2xl border bg-card p-5 text-card-foreground shadow-lg shadow-primary/5">
          <TodoApp />
        </section>
      </main>
    </div>
  )
}
