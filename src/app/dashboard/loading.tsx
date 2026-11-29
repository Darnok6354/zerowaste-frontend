import { Refrigerator, Clock, Leaf } from "lucide-react";

import MyFridgeListSkeleton from "../components/MyFridgeListSkeleton";
import ExpiringSoonCardSkeleton from "../components/ExpiringSoonCardSkeleton";
import GenerateRecipesButton from "../components/GenerateRecipesButton";

export default function DashboardLoading() {
  const stats = [
    {
      icon: Refrigerator,
      title: "Items in your fridge",
      description: "fresh possibilities",
      color: "bg-emerald-50 text-emerald-700",
    },
    {
      icon: Clock,
      title: "Need a little love",
      description: "expiring soon",
      color: "bg-orange-50 text-orange-600",
    },
    {
      icon: Leaf,
      title: "Food saved this month",
      description: "items consumed",
      color: "bg-emerald-50 text-emerald-700",
    },
  ];

  return (
    <div className="p-4 md:p-8 w-full max-w-7xl mx-auto">

      {/* Nagłówek */}
      <header className="mb-6 md:mb-8">
        <p className="text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5 md:mb-2">
          • Less waste, more good
        </p>

        <h1 className="text-3xl md:text-4xl font-heading font-bold text-slate-800 mb-2 flex flex-wrap items-center gap-2">
          Good morning,

          <span className="inline-block h-8 md:h-10 w-28 bg-slate-200 rounded-lg animate-pulse" />
        </h1>

        <p className="text-sm md:text-base text-slate-500 leading-relaxed">
          Here&apos;s what&apos;s fresh in your kitchen.
          Let&apos;s make the most of it.
        </p>
      </header>

      {/* Statystyki */}
      <div className="mb-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          {stats.map((stat) => (
            <div
              key={stat.title}
              className="bg-white border border-slate-100 rounded-2xl p-5 flex flex-col justify-between shadow-sm"
            >
              <div className={`${stat.color} p-2 rounded-xl w-fit mb-4`}>
                <stat.icon size={24} strokeWidth={2} />
              </div>

              <div>
                <p className="text-xs text-slate-500 font-medium mb-1">
                  {stat.title}
                </p>

                <div className="h-9 w-14 bg-slate-200 rounded-lg animate-pulse mb-1" />

                <p className="text-[10px] text-slate-400">
                  {stat.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Główny grid */}
      <div className="flex flex-col lg:grid lg:grid-cols-12 gap-6 lg:gap-8">

        <div className="lg:col-span-8 min-w-0">
          <MyFridgeListSkeleton />
        </div>

        <div className="lg:col-span-4 min-w-0 flex flex-col gap-6">
          <GenerateRecipesButton />
          <ExpiringSoonCardSkeleton />
        </div>

      </div>
    </div>
  );
}