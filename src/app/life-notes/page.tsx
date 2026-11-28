import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";

import { Card, CardTitle } from "@/components/ui/card";

const noteTitles: Record<string, string> = {
  "2026-fall": "2026 年秋季预算：九月底前的开支与搬家储备",
  compound: "十万美元交易账户：如何管理风险与复利",
  ethbtc: "比特币熊市中，以太坊会重现 2022 年的相对强势吗？",
  hyper: "加密监管收紧时，中心化与去中心化交易所有何不同？",
  nvidia: "如何检查英伟达游戏滤镜是否开启",
  "rent-plan": "三种合租方案：九个月能省多少钱？",
  rwa: "现实资产上链：哪些代币能捕获增长价值？",
  stipend: "津贴记录",
};

function titleFromSlug(slug: string) {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function getNotes() {
  const notesDirectory = join(process.cwd(), "src", "app", "life-notes");

  return readdirSync(notesDirectory, { withFileTypes: true })
    .filter(
      (entry) =>
        entry.isDirectory() &&
        existsSync(join(notesDirectory, entry.name, "page.tsx")),
    )
    .map((entry) => ({
      href: `/life-notes/${entry.name}`,
      title: noteTitles[entry.name] ?? titleFromSlug(entry.name),
    }))
    .sort((a, b) => a.title.localeCompare(b.title, "zh-CN"));
}

export const metadata = {
  title: "生活笔记 | Bruce Chen",
  description: "记录生活安排、技术问题和个人研究。",
};

export default function NotesPage() {
  const notes = getNotes();

  return (
    <div className="mx-auto w-full max-w-5xl py-6 md:py-10">
      <section className="mb-8">
        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <FileText className="h-5 w-5" />
        </div>
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">生活笔记</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
          记录生活安排、技术问题和个人研究。
        </p>
      </section>

      <section
        aria-label="生活笔记目录"
        className="grid gap-3"
      >
        {notes.map((note) => (
          <Link
            key={note.href}
            href={note.href}
            className="group rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <Card className="flex min-h-12 flex-row items-center gap-3 px-4 py-2 transition-colors group-hover:border-primary/40 group-hover:bg-muted/40">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground transition-colors group-hover:bg-primary/10 group-hover:text-primary">
                <FileText className="h-4 w-4" />
              </div>

              <CardTitle className="min-w-0 flex-1 text-base leading-snug">
                {note.title}
              </CardTitle>

              <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
            </Card>
          </Link>
        ))}
      </section>
    </div>
  );
}
