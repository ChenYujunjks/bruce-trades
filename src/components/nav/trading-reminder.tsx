const reminders = ["关键位置", "关键信号", "心态管理", "仓位管理"];

export default function TradingReminder() {
  return (
    <aside
      aria-label="交易指南针"
      className="col-span-2 row-start-2 rounded-lg bg-emerald-100 px-2 py-2 sm:px-6 lg:col-span-1 lg:col-start-2 lg:row-start-1 dark:bg-emerald-950"
    >
      <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm font-bold tracking-wide text-emerald-800 sm:gap-x-10 sm:text-base lg:gap-x-12 xl:gap-x-16 dark:text-emerald-200">
        {reminders.map((reminder) => (
          <li key={reminder} className="whitespace-nowrap">{reminder}</li>
        ))}
      </ul>
    </aside>
  );
}
