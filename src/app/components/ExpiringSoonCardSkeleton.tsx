import { Clock } from "lucide-react";

export default function ExpiringSoonCardSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading expiring products"
      className="bg-[#fff9eb] border border-[#f5e6c7] rounded-3xl p-6 shadow-sm mb-6 flex flex-col"
    >
      {/* Nagłówek */}
      <div className="flex items-center justify-between mb-3">

        <div className="flex items-center gap-3">
          <Clock
            size={24}
            strokeWidth={2}
            className="text-[#a3794b]"
          />

          <h3 className="text-xl font-bold text-[#805828]">
            Expiring soon
          </h3>
        </div>

        <div className="h-6 w-8 rounded-md bg-[#f5e6c7] animate-pulse" />
      </div>

      <p className="text-[#966b39] text-sm mb-5 pr-4">
        A little love before it&apos;s too late.
        Let&apos;s put these ingredients to good use.
      </p>

      {/* Skeleton listy */}
      <div className="flex md:flex-col gap-3 overflow-x-hidden pb-4 md:pb-1 mb-2 animate-pulse">

        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="bg-white border border-[#f5e6c7] rounded-2xl p-3.5 min-w-[160px] md:min-w-0 md:w-full shrink-0 flex items-center gap-3 shadow-sm"
          >
            <div className="w-10 h-10 rounded-xl bg-slate-100 shrink-0" />

            <div className="flex-1 min-w-0 space-y-2">

              <div className="h-3.5 w-24 max-w-full bg-slate-200 rounded" />

              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1.5">

                <div className="h-3 w-12 bg-slate-100 rounded" />

                <div className="h-4 w-14 bg-[#fff2d6] rounded-md" />

              </div>
            </div>
          </div>
        ))}

      </div>

      <p className="text-center text-[10px] text-[#a3794b] mt-4 font-medium uppercase tracking-wider">
        Good food deserves a second chance.
      </p>

    </div>
  );
}