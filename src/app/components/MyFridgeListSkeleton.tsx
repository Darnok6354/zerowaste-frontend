import { Search, Plus } from "lucide-react";

export default function MyFridgeListSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading fridge products"
      className="bg-white rounded-2xl border border-slate-100
                 shadow-sm overflow-hidden flex flex-col h-full"
    >
      {/* Nagłówek */}
      <div className="p-5">
        <div className="flex items-center gap-3 mb-1">
          <h2 className="font-heading font-bold text-lg text-slate-800">
            My fridge
          </h2>

          <div className="h-5 w-14 bg-slate-100 rounded-full animate-pulse" />
        </div>

        <p className="text-xs text-slate-500 mb-4">
          A little organization. A lot less waste.
        </p>

        {/* Zakładki */}
        <div className="flex items-center gap-2 mb-3">
          <div className="px-3 py-1.5 text-sm font-medium rounded-lg
                          bg-[#f3f6f0] text-emerald-800">
            All items
          </div>

          <div className="px-3 py-1.5 text-sm font-medium text-slate-500">
            Expiring soon
          </div>
        </div>

        {/* Wyszukiwarka */}
        <div className="relative w-full">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            size={16}
          />

          <input
            disabled
            placeholder="Search items..."
            className="w-full pl-9 pr-4 py-2 bg-white border
                       border-slate-100 rounded-xl text-sm
                       placeholder:text-slate-400"
          />
        </div>
      </div>

      {/* Skeleton produktów */}
      <div className="divide-y divide-slate-50 border-t
                      border-slate-50 flex-1 animate-pulse">

        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className="p-5 grid grid-cols-2
                       min-[450px]:grid-cols-[1.5fr_1fr_1fr_1fr]
                       items-center gap-4"
          >
            {/* Zdjęcie i nazwa */}
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-slate-100 shrink-0" />

              <div className="flex-1 space-y-2">
                <div className="h-3 w-20 max-w-full bg-slate-200 rounded" />
                <div className="h-2.5 w-14 max-w-full bg-slate-100 rounded" />
              </div>
            </div>

            {/* Ilość */}
            <div className="flex justify-center">
              <div className="h-3 w-10 bg-slate-200 rounded" />
            </div>

            {/* Status */}
            <div className="flex justify-center">
              <div className="h-6 w-16 bg-slate-100 rounded-md" />
            </div>

            {/* Data ważności */}
            <div className="flex justify-center">
              <div className="h-3 w-12 bg-slate-200 rounded" />
            </div>
          </div>
        ))}

      </div>

      {/* Stopka */}
      <div className="p-4 border-t border-slate-50 flex
                      items-center justify-between bg-slate-50/30">

        <div className="flex items-center gap-2 text-xs text-slate-500">
          <div className="w-1.5 h-1.5 rounded-full bg-green-600" />
          Fresh food, fresh possibilities.
        </div>

        <button
          disabled
          className="text-green-800 opacity-50 text-sm
                     font-medium flex items-center gap-1"
        >
          <Plus size={16} />
          Add an item
        </button>
      </div>
    </div>
  );
}