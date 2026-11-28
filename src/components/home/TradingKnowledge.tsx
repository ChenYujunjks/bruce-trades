"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, ChevronRight } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

import { tradingNoteTitles } from "@/lib/trading-note-titles";

const categories = [
  {
    title: "市场结构",
    topics: [
      {
        title: "交易笔记与复盘",
        href: "/trading-notes",
        description: "Personal trading notes, setups, execution reviews, and lessons learned.",
      },
      {
        title: tradingNoteTitles["ssl-reaction"],
        href: "/trading-notes/ssl-reaction",
        description: "SSL 扫荡反应的两种市场反应模型",
      },
      {
        title: tradingNoteTitles["long-lower-shadow"],
        href: "/trading-notes/long-lower-shadow",
        description: "Sweep Reclaim 长下影线与假跌破收回模型",
      },
      {
        title: tradingNoteTitles["reversal-patterns"],
        href: "/trading-notes/reversal-patterns",
        description: "Double Bottom / Inverse Head and Shoulders 双底与头肩底反转模型",
      },
      {
        title: tradingNoteTitles["trading-models"],
        href: "/trading-notes/trading-models",
        description: "Funding Trap / FVG Continuation / Absorption 多指标组合交易模型",
      },
    ],
  },
  {
    title: "聪明钱与 ICT",
    topics: [
      {
        title: "聪明钱与 ICT 框架概览",
        href: "/trading-concept/page",
        description: "聪明钱与流动性框架：市场结构、订单块与交易确认逻辑",
      },
      {
        title: "流动性与扫单",
        href: "/trading-concept/liquidity",
        description: "BSL / SSL, liquidity sweeps, stop hunts, and reversal logic.",
      },
      {
        title: "买方流动性扫单模型",
        href: "/trading-concept/bsl",
        description: "Buy-side liquidity model and sweep-reclaim setups.",
      },
      {
        title: "公允价值缺口",
        href: "/trading-concept/fvg-model",
        description: "ICT imbalance zones for liquidity-sweep pullbacks and displacement validation.",
      },
      {
        title: "关联市场背离",
        href: "/trading-concept/smt",
        description: "Smart Money Technique notes for divergence between correlated markets.",
      },
    ],
  },
  {
    title: "衍生品资金流",
    topics: [
      {
        title: "大户多空比",
        href: "/trading-concept/top-trader-long-short-ratio",
        description: "大户多空比",
      },
      {
        title: "未平仓量",
        href: "/trading-concept/oi",
        description: "Judge whether price movement is driven by new positions or position release.",
      },
      {
        title: "资金费率",
        href: "/trading-concept/funding-rates",
        description: "Understand market crowding, long/short bias, and liquidation risk.",
      },
      {
        title: "主动买卖量差",
        href: "/trading-concept/delta",
        description: "Analyze aggressive buying and selling pressure behind price moves.",
      },
      {
        title: "累计成交量差",
        href: "/trading-concept/cvd",
        description: "Cumulative Volume Delta, divergence, and order flow confirmation.",
      },
    ],
  },
];

export default function TradingKnowledge() {
  const titleId = useId();
  const [categoryOnBack, setCategoryOnBack] = useState<(typeof categories)[number] | null>(null);
  const [open, setOpen] = useState(false);
  const [category, setCategory] = useState<(typeof categories)[number] | null>(null);

  function handleOpenChange(nextOpen: boolean) {
    if (nextOpen) {
      setCategory(null);
      setCategoryOnBack(null);
    }
    setOpen(nextOpen);
  }

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger
        type="button"
        className="fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 inline-flex h-11 items-center gap-2 rounded-full border bg-background px-3.5 text-sm font-medium text-foreground shadow-sm transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-[state=open]:bg-muted sm:right-6"
      >
        <BookOpen className="size-[18px]" aria-hidden="true" />
        ICT 知识
      </PopoverTrigger>
      <PopoverContent
        side="top"
        align="end"
        sideOffset={10}
        collisionPadding={12}
        aria-labelledby={titleId}
        className="max-h-(--radix-popover-content-available-height) w-80 max-w-[calc(100vw-1.5rem)] overflow-y-auto rounded-xl p-3"
      >
        <div className="mb-2 flex items-center gap-2 px-2">
          {category && (
            <button
              ref={(element) => { element?.focus(); }}
              type="button"
              aria-label="返回知识分类"
              onClick={() => {
                setCategoryOnBack(category);
                setCategory(null);
              }}
              className="grid size-8 shrink-0 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
            </button>
          )}
          <h2 id={titleId} className="py-1 text-sm font-semibold">
            {category?.title ?? "交易知识"}
          </h2>
        </div>
        {category ? (
          <ul>
            {category.topics.map((topic) => (
              <li key={topic.href}>
                <Link
                  href={topic.href}
                  onNavigate={() => handleOpenChange(false)}
                  className="block rounded-md px-2 py-2 hover:bg-muted hover:no-underline focus-visible:outline-2 focus-visible:outline-ring"
                >
                  <span className="block text-sm font-medium">{topic.title}</span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">
                    {topic.description}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <ul>
            {categories.map((item) => (
              <li key={item.title}>
                <button
                  ref={item.title === categoryOnBack?.title ? (element) => { element?.focus(); } : undefined}
                  type="button"
                  onClick={() => setCategory(item)}
                  className="flex w-full items-center justify-between gap-2 rounded-md px-2 py-2.5 text-left text-sm hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
                >
                  {item.title}
                  <ChevronRight className="size-4 text-muted-foreground" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </PopoverContent>
    </Popover>
  );
}
