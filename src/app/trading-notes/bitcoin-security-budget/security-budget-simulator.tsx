"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";

const years = [2026, 2028, 2032, 2036, 2040, 2044];
const money = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export default function SecurityBudgetSimulator() {
  const [price, setPrice] = useState(60000);
  const [fee, setFee] = useState(0.02);
  const [epoch, setEpoch] = useState(0);
  const subsidy = 3.125 / 2 ** epoch;
  const total = (subsidy + fee) * price;
  const base = (3.125 + 0.02) * 60000;
  const share = fee / (subsidy + fee) * 100;
  return <Card className="mt-5 p-5 md:p-6">
    <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Interactive scenario</p>
    <h3 className="mt-2 text-xl font-semibold">自己调整币价、手续费与减半周期</h3>
    <p className="mt-2 text-sm leading-6 text-muted-foreground">以下为假设情景。手续费指每个区块的平均 BTC 手续费，并非单笔交易费用。</p>
    <div className="mt-6 grid gap-6 md:grid-cols-2">
      <div className="grid gap-5">
        <label className="grid gap-2 text-sm font-medium"><span className="flex justify-between">BTC 价格 <span className="tabular-nums">{money(price)}</span></span><input type="range" min={10000} max={1000000} step={10000} value={price} onChange={e=>setPrice(Number(e.target.value))} className="w-full accent-amber-600"/></label>
        <label className="grid gap-2 text-sm font-medium"><span className="flex justify-between">手续费 / 区块 <span className="tabular-nums">{fee.toFixed(2)} BTC</span></span><input type="range" min={0} max={4} step={0.01} value={fee} onChange={e=>setFee(Number(e.target.value))} className="w-full accent-emerald-600"/></label>
        <label className="grid gap-2 text-sm font-medium">减半周期<select value={epoch} onChange={e=>setEpoch(Number(e.target.value))} className="rounded-md border bg-background px-3 py-2">{years.map((year,i)=><option key={year} value={i}>{year} · {(3.125/2**i).toFixed(6)} BTC / 区块</option>)}</select></label>
        <button type="button" onClick={()=>{setPrice(60000);setFee(0.02);setEpoch(0);}} className="w-fit rounded-md border px-3 py-2 text-xs font-medium hover:bg-muted">重置情景</button>
      </div>
      <div className="rounded-xl border bg-muted/30 p-5" aria-live="polite">
        <p className="text-sm text-muted-foreground">每区块矿工总收入</p><p className="mt-1 text-3xl font-semibold tabular-nums">{money(total)}</p>
        <p className="mt-2 text-xs text-muted-foreground">相对基准情景：{total/base*100 >=100 ? "+" : ""}{(total/base*100-100).toFixed(1)}%</p>
        <div className="mt-5 flex h-3 overflow-hidden rounded-full bg-muted" role="img" aria-label={`发行奖励占 ${(100-share).toFixed(1)}%，手续费占 ${share.toFixed(1)}%`}><div className="bg-amber-500" style={{width:`${100-share}%`}}/><div className="bg-emerald-500" style={{width:`${share}%`}}/></div>
        <div className="mt-4 grid gap-2 text-sm"><div className="flex justify-between gap-2"><span className="text-amber-600">发行奖励</span><span className="tabular-nums">{money(subsidy*price)}</span></div><div className="flex justify-between gap-2"><span className="text-emerald-600">手续费 ({share.toFixed(1)}%)</span><span className="tabular-nums">{money(fee*price)}</span></div></div>
        <p className="mt-4 border-t pt-3 text-xs leading-5 text-muted-foreground">维持基准美元收入所需币价：{money(base/(subsidy+fee))}。这不是安全阈值或价格预测。</p>
      </div>
    </div>
  </Card>;
}
