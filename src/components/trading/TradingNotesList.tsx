import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";

import { Card, CardTitle } from "@/components/ui/card";
import { tradingNoteDates, tradingNoteTitles } from "@/lib/trading-note-titles";

function titleFromSlug(slug: string) {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function getNotes() {
  const notesDirectory = join(
    process.cwd(),
    "src",
    "app",
    "trading-notes",
  );

  function collectNotes(directory: string, segments: string[] = []) {
    const notes: { href: string; title: string; date?: string }[] = [];

    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      // Private folders, parallel routes, and dynamic routes aren't note links.
      if (!entry.isDirectory() || /^[_@\[]/.test(entry.name)) continue;

      const isRouteGroup = entry.name.startsWith("(") && entry.name.endsWith(")");
      const nextSegments = isRouteGroup ? segments : [...segments, entry.name];
      const childDirectory = join(directory, entry.name);

      if (nextSegments.length && existsSync(join(childDirectory, "page.tsx"))) {
        const notePath = nextSegments.join("/");
        notes.push({
          href: `/trading-notes/${notePath}`,
          title: tradingNoteTitles[notePath] ?? titleFromSlug(entry.name),
          date: tradingNoteDates[notePath],
        });
      }

      notes.push(...collectNotes(childDirectory, nextSegments));
    }

    return notes;
  }

  return collectNotes(notesDirectory).sort((a, b) => a.title.localeCompare(b.title, "zh-CN"));
}

export default function TradingNotesList() {
  const notes = getNotes();

  return (
    <div className="grid gap-3">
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

            <div className="min-w-0 flex-1">
              {note.date && (
                <time dateTime={note.date} className="mb-1 block text-xs tabular-nums text-muted-foreground">
                  {note.date}
                </time>
              )}
              <CardTitle className="text-base leading-snug">{note.title}</CardTitle>
            </div>

            <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
          </Card>
        </Link>
      ))}
    </div>
  );
}
