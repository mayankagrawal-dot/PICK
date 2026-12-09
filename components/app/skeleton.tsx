/** Layout-matched placeholder shown for the instant before localStorage loads. */
export function DashboardSkeleton() {
  const block = "animate-pulse rounded-2xl border border-line/10 bg-surface";
  return (
    <div aria-hidden className="flex flex-col gap-4 sm:gap-5">
      <div className={`${block} h-[244px] sm:h-[236px]`} />
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={`${block} h-[168px]`} />
        ))}
      </div>
      <div className={`${block} h-[300px]`} />
      <div className={`${block} h-[330px]`} />
    </div>
  );
}
