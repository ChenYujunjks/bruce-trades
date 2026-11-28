export default function Hero() {
  return (
    <section className="py-6 sm:py-8" aria-labelledby="home-title">
      <p className="mb-2 text-xs font-medium text-muted-foreground">
        A personal trading notebook
      </p>
      <h1 id="home-title" className="text-xl font-semibold tracking-tight sm:text-2xl">
        记录交易，也记录每一次思考。
      </h1>
    </section>
  );
}
