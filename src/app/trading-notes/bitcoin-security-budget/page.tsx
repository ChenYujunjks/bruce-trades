import type { Metadata } from "next";
import { ArrowDown, Bitcoin, Coins, Database, ShieldCheck, Zap, AlertTriangle, Scale, Network } from "lucide-react";
import { Card } from "@/components/ui/card";
import SecurityBudgetSimulator from "./security-budget-simulator";

export const metadata: Metadata = {
  title: "比特币的安全预算 | Trading Notes",
  description: "理解减半、矿工收入、链上手续费与比特币长期安全性的关系。",
};

const epochs = [2026, 2028, 2032, 2036, 2040, 2044].map((year, i) => ({ year, subsidy: 3.125 / 2 ** i, revenue: 60000 * 3.125 / 2 ** i }));
const usd = (n: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

function Heading({ label, title }: { label: string; title: string }) {
  return <div className="mb-6"><p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">{label}</p><h2 className="mt-2 text-2xl font-semibold tracking-tight">{title}</h2></div>;
}

function RevenueChart({ ideal }: { ideal: boolean }) {
  const xs = [55, 125, 195, 265, 335, 405, 475];
  const subsidy = xs.map((_, i) => 100 / 2 ** i);
  const fees = subsidy.map((v) => ideal ? 100 - v : 1);
  const line = (values: number[]) => values.map((v, i) => `${xs[i]},${190 - v * 1.45}`).join(" ");
  return <Card className="p-5 md:p-6">
    <h3 className="font-semibold">{ideal ? "理想情况：手续费接替发行奖励" : "担忧情景：手续费长期低迷"}</h3>
    <p className="mt-2 text-sm text-muted-foreground">假设币价不变；以初始发行收入为 100，非真实预测。</p>
    <svg viewBox="0 0 510 235" className="mt-5 w-full" role="img" aria-label={ideal ? "发行收入下降，手续费上升，总收入稳定" : "发行收入下降，手续费低迷，总收入下降"}>
      {[0,25,50,75,100].map(v => <g key={v}><line x1="55" x2="475" y1={190-v*1.45} y2={190-v*1.45} stroke="currentColor" opacity=".12"/><text x="45" y={194-v*1.45} textAnchor="end" fontSize="11" fill="currentColor" opacity=".6">{v}</text></g>)}
      <polyline points={line(subsidy)} fill="none" stroke="#d97706" strokeWidth="3" strokeLinejoin="round"/>
      <polyline points={line(fees)} fill="none" stroke="#059669" strokeWidth="3" strokeLinejoin="round"/>
      <polyline points={line(subsidy.map((v,i)=>v+fees[i]))} fill="none" stroke={ideal ? "#64748b" : "#dc2626"} strokeWidth="2.5" strokeDasharray="6 5"/>
      <text x="55" y="215" fontSize="11" fill="currentColor">早期</text><text x="475" y="215" textAnchor="end" fontSize="11" fill="currentColor">未来</text>
    </svg>
    <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground">
      <span className="flex items-center gap-2"><i className="h-0.5 w-5 bg-amber-600"/>发行奖励</span><span className="flex items-center gap-2"><i className="h-0.5 w-5 bg-emerald-600"/>手续费</span><span className="flex items-center gap-2"><i className={`w-5 border-t-2 border-dashed ${ideal ? "border-slate-500" : "border-red-600"}`}/>总收入</span>
    </div>
    <p className="mt-5 text-sm leading-7 text-muted-foreground">{ideal ? "手续费增加，弥补发行补贴的下降。这是一种可能的长期转型路径，而非协议保证。" : "如果手续费无法补足发行奖励，且币价没有上涨，矿工总收入就会下降。"}</p>
  </Card>;
}

function Flow({ items }: { items: string[] }) {
  return <div className="grid gap-2">{items.map((item,i)=><div key={item} className="grid justify-items-center gap-2">{i>0 && <ArrowDown aria-hidden className="h-4 w-4 text-muted-foreground"/>}<div className="w-full rounded-lg border bg-background px-4 py-3 text-center text-sm font-medium leading-6">{item}</div></div>)}</div>;
}

export default function BitcoinSecurityBudgetPage() {
  return <main className="mx-auto w-full max-w-5xl px-4 py-6 md:px-0 md:py-10">
    <header className="mb-12"><div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600"><Bitcoin className="h-6 w-6"/></div><p className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">Bitcoin Fundamentals / Security Budget</p><h1 className="mt-3 max-w-4xl text-3xl font-semibold tracking-tight md:text-4xl">当发行奖励逐渐消失，<br className="hidden sm:block"/>谁来支付比特币的安全成本？</h1><p className="mt-5 max-w-3xl text-base leading-8 text-muted-foreground">这不是一个关于 BTC 短期涨跌的问题，而是关于比特币能否从依靠新增发行补贴的网络，转型为依靠真实结算需求维持安全性的网络。</p></header>
    <section className="mb-14"><Heading label="01 / Miner revenue" title="矿工靠什么赚钱？"/><div className="grid gap-4 sm:grid-cols-2">{[{icon:Coins,title:"区块发行奖励",value:"99.33%",desc:"协议发行新的 BTC，每约 21 万个区块减半。",color:"text-amber-600"},{icon:Network,title:"链上交易手续费",value:"0.67%",desc:"用户竞争有限区块空间时支付给矿工的费用。",color:"text-emerald-600"}].map(({icon:Icon,title,value,desc,color})=><Card key={title} className="p-6"><Icon className={`h-6 w-6 ${color}`}/><p className="mt-4 text-sm font-medium text-muted-foreground">{title}</p><p className={`mt-2 text-4xl font-semibold tabular-nums ${color}`}>{value}</p><p className="mt-3 text-sm leading-7 text-muted-foreground">{desc}</p></Card>)}</div><Card className="mt-4 p-5"><div role="img" aria-label="发行奖励占99.33%，手续费占0.67%" className="flex h-3 overflow-hidden rounded-full bg-muted"><div className="bg-amber-500" style={{width:"99.33%"}}/><div className="bg-emerald-500" style={{width:"0.67%"}}/></div><p className="mt-3 text-xs leading-6 text-muted-foreground">比例取自讨论中引用的剑桥研究数据，未在本页面独立核验，不是实时数据。</p><div className="mt-4 border-t pt-4 text-center text-lg font-medium">美元矿工收入 = BTC 价格 ×（发行奖励 + 手续费）</div></Card></section>
    <section className="mb-14"><Heading label="02 / Two scenarios" title="理想情况与她担心的情况"/><div className="grid gap-4"><RevenueChart ideal/><RevenueChart ideal={false}/></div></section>
    <section className="mb-14"><Heading label="03 / Halving" title="如果 BTC 长期维持在 $60,000"/><Card className="overflow-hidden p-5 md:p-6"><p className="mb-5 text-sm leading-7 text-muted-foreground">忽略手续费，假设价格固定。2026 为基准年份，此后为预计减半年份，每行表示单个区块的发行收入。</p><div className="overflow-x-auto"><table className="w-full min-w-[420px] text-left text-sm"><thead className="border-b text-muted-foreground"><tr><th className="pb-3 font-medium">年份</th><th className="pb-3 font-medium">BTC / 区块</th><th className="pb-3 text-right font-medium">美元收入</th></tr></thead><tbody>{epochs.map(e=><tr key={e.year} className="border-b last:border-0"><td className="py-3">{e.year}</td><td className="py-3 tabular-nums">{e.subsidy}</td><td className="py-3 text-right tabular-nums">{usd(e.revenue)}</td></tr>)}</tbody></table></div><div className="mt-6 grid gap-3">{epochs.map(e=><div key={e.year} className="grid grid-cols-[3rem_1fr_6rem] items-center gap-3 text-xs tabular-nums"><span>{e.year}</span><div className="h-4 overflow-hidden rounded bg-muted"><div className="h-full rounded bg-amber-500/80" style={{width:`${e.revenue/epochs[0].revenue*100}%`}}/></div><span className="text-right">{usd(e.revenue)}</span></div>)}</div></Card><SecurityBudgetSimulator/></section>
    <section className="mb-14"><Heading label="04 / Settlement demand" title="为什么她要提到交易所和 ETF？"/><div className="grid gap-4 md:grid-cols-2"><Card className="p-6"><Network className="h-6 w-6 text-emerald-600"/><h3 className="my-4 font-semibold">链上转账</h3><Flow items={["用户 A 向用户 B 转账","交易进入 Bitcoin 主链","矿工获得链上手续费"]}/></Card><Card className="p-6"><Database className="h-6 w-6 text-muted-foreground"/><h3 className="my-4 font-semibold">中心化平台内部交易</h3><Flow items={["用户 A 买入，用户 B 卖出","平台更新内部账户或份额记录","交易费用通常归平台，而非矿工"]}/></Card></div><p className="mt-5 text-sm leading-7 text-muted-foreground">ETF 申赎、托管调拨和交易所提现仍可能产生链上交易。但金融资产采用率增长，并不必然带来同比例的主链手续费增长。</p></section>
    <section className="mb-14"><Heading label="05 / Difficulty adjustment" title="矿工退出之后，网络就停止了吗？"/><div className="grid gap-4 md:grid-cols-2"><Card className="p-6"><ShieldCheck className="mb-4 h-6 w-6 text-emerald-600"/><h3 className="mb-4 font-semibold">网络运行的缓冲机制</h3><Flow items={["矿工收入下降","部分矿工退出，算力下降","每 2,016 个区块调整难度","剩余矿工竞争压力降低"]}/></Card><Card className="p-6"><AlertTriangle className="mb-4 h-6 w-6 text-amber-600"/><h3 className="mb-4 font-semibold">潜在的自我强化风险</h3><Flow items={["BTC 价格或安全预算下降","算力下降，攻击成本可能降低","市场信心可能受损","BTC 价格可能进一步下跌"]}/><div className="mt-3 text-center text-xs text-muted-foreground">↳ 可能重新强化第一步，但并非必然</div></Card></div><p className="mt-5 border-l-2 border-primary pl-4 text-sm font-medium leading-7">难度调整能够帮助网络恢复正常出块速度，但不能保证经济安全性维持在原有水平。</p></section>
    <section className="mb-14"><Heading label="06 / What to watch" title="哪些因素能够缓解这个问题？"/><div className="grid gap-4 md:grid-cols-3">{[{icon:Bitcoin,title:"币价上涨",desc:"提高 BTC 计价奖励的美元价值，但不能假定价格永远上涨。"},{icon:Coins,title:"手续费增长",desc:"更多真实的区块空间付费需求，直接补充矿工收入。"},{icon:Zap,title:"挖矿效率提高",desc:"更高效的矿机和低成本能源可以缓解盈利压力，但不等于安全预算增加。"}].map(({icon:Icon,title,desc})=><Card key={title} className="p-5"><Icon className="h-6 w-6 text-primary"/><h3 className="mt-4 font-semibold">{title}</h3><p className="mt-2 text-sm leading-7 text-muted-foreground">{desc}</p></Card>)}</div></section>
    <section><Card className="border-primary/20 p-6 md:p-8"><Scale className="mb-4 h-6 w-6 text-primary"/><p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Final takeaway</p><h2 className="mt-3 text-2xl font-semibold tracking-tight">她担心的不是无人挖矿，而是安全预算的长期可持续性</h2><p className="mt-4 text-base leading-8 text-muted-foreground">发行奖励持续减少，链上手续费可能无法接替，而币价持续上涨又无法保证。这三者共同构成长期风险。网络安全性是否真的下降，还取决于算力市场、攻击成本、矿机效率及其他因素。</p><p className="mt-5 border-l-2 border-primary pl-4 text-sm font-medium leading-7">一个值得研究的长期基本面风险，不等于一个已经成立的短期做空信号。</p></Card></section>
  </main>;
}
