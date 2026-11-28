import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Hero from "@/components/home/Hero";
import TradingKnowledge from "@/components/home/TradingKnowledge";
import TradingCompass from "@/components/home/TradingCompass";
import Footer from "@/components/home/Footer";
import TradingNotesList from "@/components/trading/TradingNotesList";

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl pb-12">
      <Hero />
      <section className="border-t py-10 sm:py-14" aria-labelledby="trade-notes-title">
        <h2 id="trade-notes-title" className="mb-5 text-2xl font-semibold tracking-tight">
          Trade Notes
        </h2>
        <TradingNotesList />
      </section>
      <Link
        href="/notes"
        className="group mb-10 block rounded-2xl border bg-card p-6 transition-colors hover:border-foreground/30 hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:mb-14"
      >
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-medium">个人想法与记录</h2>
          <ArrowUpRight className="size-5 text-muted-foreground" aria-hidden="true" />
        </div>
        <p className="mt-2 text-sm leading-7 text-muted-foreground">收集尚在生长的想法，以及交易之外值得记下的思考。</p>
      </Link>
      <div className="mb-10">
        <TradingCompass />
      </div>
      <Footer />
      <TradingKnowledge />
    </div>
  );
}
