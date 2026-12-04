// app/(trading)/support-resistance/page.tsx
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const levels = [
  {
    label: "绿线 · 82,588",
    color: "border-l-green-500",
    title: "前高被突破后，回踩能守住吗？",
    text: "从图左侧看，五月的反弹在这里见顶。右侧价格从黄线附近起涨，越过这个前高，最高接近 87,000。后来价格回到绿线下方，反弹也没能持续站回去。到这一步，最先失效的是“突破前高后继续上涨”这个判断。",
  },
  {
    label: "黄线 · 75,533",
    color: "border-l-yellow-500",
    title: "推动新高的那一段上涨还在吗？",
    text: "右侧突破绿线前，价格曾在黄线附近止跌，随后向上打出新高。黄线因此标记了最近这段上涨的起点。后来价格跌穿黄线并继续向下，意味着从这里涨到 87,000 的进展已经全部回吐。",
  },
  {
    label: "红线 · 66,861",
    color: "border-l-red-500",
    title: "价格还能留在旧区间上方吗？",
    text: "往左看，夏季盘整的几次反弹在红线附近受阻。价格后来向上离开这个区间，进入更高的价格带。跌回红线下方，说明连这次更早的突破也失去了。三条线对应三段走势，各自检验不同的持仓理由。",
  },
];

export default function SupportResistancePage() {
  return (
    <main lang="zh-CN" className="min-h-screen bg-background text-foreground">
      <article className="mx-auto max-w-5xl space-y-8 px-4 py-10 sm:px-6">
        <header className="space-y-4 motion-safe:animate-fadeSlide">
          <Badge variant="outline" className="border-brand/40 text-brand">
            Trading Concept
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight md:text-5xl">
            从支撑到假突破：一笔突破多单何时失效？
          </h1>
          <p className="max-w-3xl leading-7 text-muted-foreground">
            先遮住图右侧的大跌。假设我在 BTC 越过 82,600 时买入，
            哪个位置让我开始怀疑这笔交易？哪种走势能让我确认入场理由已经失效？
          </p>
        </header>

        <figure className="space-y-3">
          <a href="/resist1.png" target="_blank" rel="noreferrer"
            aria-label="打开 BTC/USDT 日线原图（新标签页）"
            className="block overflow-hidden rounded-xl border border-card-border focus-visible:outline-brand">
            <Image src="/resist1.png" width={2048} height={1049}
              sizes="(min-width: 1024px) 976px, 100vw"
              alt="BTC/USDT 日线。价格从红线下方的盘整区上行，在黄线附近止跌后突破绿线前高，随后依次跌回三条线下方。"
              className="h-auto w-full" />
          </a>
          <figcaption className="text-sm text-muted-foreground">
            币安 BTC/USDT 日线 · 点击查看原图。文中的 82,600、76,000、66,900 为图中三个区域的近似值。
          </figcaption>
        </figure>

        <section aria-label="从上往下读三条线" className="grid gap-4 lg:grid-cols-3">
          {levels.map((level) => (
            <Card key={level.label} className={`border-l-4 ${level.color}`}>
              <CardHeader className="space-y-2">
                <p className="font-mono text-sm">{level.label}</p>
                <CardTitle className="text-lg">{level.title}</CardTitle>
              </CardHeader>
              <CardContent className="leading-7 text-muted-foreground">{level.text}</CardContent>
            </Card>
          ))}
        </section>

        <Card>
          <CardHeader><CardTitle>横线为什么画在这里？</CardTitle></CardHeader>
          <CardContent className="space-y-4 leading-7">
            <p>看黄线。假如价格只是在 76,000 附近横盘，我们知道买卖双方愿意在这一带成交。每笔成交都有买家和卖家，成交活跃本身无法告诉我们下一步谁能推动价格。</p>
            <p>更有辨识度的是随后发生的事。卖方几次尝试压低价格，低价都没能维持；随后价格从这里上涨，连前高也越了过去。这段反应给了我一个理由，把黄线附近标成潜在支撑。</p>
            <p className="text-muted-foreground">从盘口想象，可能是持续补进的限价买单接住了主动卖单，也可能只是主动卖盘减少。日线能验证的是价格反应，无法告诉我们当时有多少买单补进来。横线只标出观察区域，几美元的偏差不必单独解读。</p>
          </CardContent>
        </Card>

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader><CardTitle>前高怎样变成支撑？</CardTitle></CardHeader>
            <CardContent className="space-y-3 leading-7">
              <p>第一次冲过 82,600，追突破的多头可能在买，原先做空的人也可能买回平仓。等空头回补结束，下一轮卖盘出现，还有谁愿意在这个价格接货？</p>
              <p>回踩给出了验证机会。如果价格回到前高附近止跌，重新上涨并越过回踩后的局部高点，说明这一带确实出现了承接。旧阻力就有了充当新支撑的证据。</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>支撑失守后，哪里会出现新阻力？</CardTitle></CardHeader>
            <CardContent className="space-y-3 leading-7">
              <p>假设我在绿线附近接了回踩，价格却跌到了线下。反弹回成本区时，我可能卖出离场；看空的人也可能借反弹开空。两类交易都可能带来卖单。</p>
              <p>如果反弹到旧支撑附近停住，再转头创出更低的低点，这一带才显示出阻力作用。所谓“被套多头变成空头”，说的是平多会增加卖压；卖完以后，交易者可以只持有现金。</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader><CardTitle>用 ICT 读黄线：刺破以后，价格去了哪里？</CardTitle></CardHeader>
          <CardContent className="space-y-4 leading-7">
            <p>前低下方可能聚集多头的卖出止损。用 ICT 的说法，这一带存在潜在的卖方流动性（sell-side liquidity）。同样是盘中跌穿黄线，接下来有两种读法。</p>
            <p><strong>刺破后收回。</strong> 如果价格短暂下探，很快收回黄线上方，又向上突破最近一个短线反弹高点，这更符合“扫过前低后转强”的路径。单凭一根下影线，还不能确认哪些订单实际被触发。</p>
            <Separator />
            <p><strong>跌穿后延续。</strong> 如果较大的阴线实体穿过关键低点，收在区域下方，之后继续向下，或反抽也站不回去，就有了向下位移（displacement）和结构转弱的证据。图右侧失守黄线后，价格很快跌向红线，走出的就是下行延续。</p>
          </CardContent>
        </Card>

        <Card className="border-brand/30 bg-brand/5">
          <CardHeader><CardTitle>我的交易笔记：开仓前先写下退出条件</CardTitle></CardHeader>
          <CardContent className="space-y-4 leading-7">
            <blockquote className="border-l-2 border-brand pl-4">
              假设我在 84,000 做多，依据是日线突破 82,600。我的示例规则是：如果日线收回事先标好的前高区域下沿之下，我就按计划离场。若后来重新站稳，我再评估下一笔交易。
            </blockquote>
            <p>盘中触价执行和等日线收盘执行，会产生不同的成交结果。前者可能在一次下探中离场，后者可能等到更低的价格才退出。开仓前要把观察周期、区域下沿、执行方式和能承担的损失一起定好。</p>
            <p className="font-medium">复盘时只问一句：跌破绿线后，我继续持仓，是原计划允许，还是临时把止损理由从绿线换成了黄线，又从黄线换成了红线？</p>
          </CardContent>
        </Card>
      </article>
    </main>
  );
}
