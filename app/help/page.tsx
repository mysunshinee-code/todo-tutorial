import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "사용법 | todo",
}

const SECTIONS: { title: string; items: string[] }[] = [
  {
    title: "할 일 추가",
    items: ["입력창에 할 일을 쓰고 Enter를 누르면 목록에 추가됩니다."],
  },
  {
    title: "완료 표시",
    items: [
      "왼쪽 체크박스를 누르면 완료로 표시되고, 다시 누르면 되돌아갑니다.",
    ],
  },
  {
    title: "수정",
    items: [
      "할 일 글자를 두 번 클릭하면 수정할 수 있습니다.",
      "Enter로 저장하고, Esc로 취소합니다. 비워 두면 원래 내용이 유지됩니다.",
    ],
  },
  {
    title: "삭제",
    items: [
      "오른쪽 휴지통 버튼으로 하나씩 지웁니다.",
      "'완료한 일 지우기' 버튼으로 완료한 항목을 한 번에 지웁니다.",
    ],
  },
  {
    title: "필터",
    items: ["전체 · 진행중 · 완료 탭으로 보고 싶은 할 일만 골라 봅니다."],
  },
  {
    title: "저장",
    items: [
      "할 일은 이 브라우저에 자동으로 저장되어 새로고침해도 남아 있습니다.",
      "다른 브라우저나 기기에서는 보이지 않습니다.",
    ],
  },
]

export default function HelpPage() {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-md flex-col gap-6 p-6 pt-16">
      <h1 className="text-3xl font-bold tracking-tight">사용법</h1>
      <div className="flex flex-col gap-5">
        {SECTIONS.map(({ title, items }) => (
          <section key={title} className="flex flex-col gap-1.5">
            <h2 className="text-base font-semibold">{title}</h2>
            <ul className="flex list-disc flex-col gap-1 pl-5 text-sm text-muted-foreground">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <Link
        href="/"
        className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
      >
        ← 할 일 목록으로 돌아가기
      </Link>
    </main>
  )
}
