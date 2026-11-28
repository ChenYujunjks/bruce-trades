import Link from "next/link";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import ThemeToggle from "@/components/nav/themetoggle";
import TradingReminder from "@/components/nav/trading-reminder";
import { Toaster } from "@/components/ui/sonner";
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata = {
  title: "Bruce Trades | 交易手记",
  description: "记录个人交易、trading ideas、交易笔记与实盘经验。关键位置，关键信号，心态管理，仓位管理。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body
        className={`${inter.className} bg-[--color-background] flex flex-col min-h-screen`}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <header
            className="
              sticky top-0 z-50
              backdrop-blur  /* 毛玻璃效果 */
              bg-white/80       /* 浅色:80% 不透明白 */
              dark:bg-zinc-900/60   /* 深色:60% 不透明深灰 */
              border-b border-[--color-card-border]
            "
          >
            <div className="relative z-10 container mx-auto px-4 py-3 sm:px-6 sm:py-4">
              <div className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
                <Link
                  href="/"
                  className="justify-self-start text-lg font-semibold tracking-tight text-foreground transition hover:text-emerald-700 dark:hover:text-emerald-200"
                >
                  Bruce Trades
                </Link>
                <TradingReminder />
                <div className="col-start-2 row-start-1 justify-self-end lg:col-start-3">
                  <ThemeToggle />
                </div>
              </div>
            </div>
          </header>

          <main className="flex-1 container mx-auto p-6">{children}</main>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
