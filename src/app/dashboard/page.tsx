import { Suspense } from "react";
import { redirect } from "next/navigation";

import { createClient } from "../lib/server";

import DashboardStats from "../components/DashboardStats";
import MyFridgeList from "../components/MyFridgeList";
import ExpiringSoonCard from "../components/ExpiringSoonCard";
import GenerateRecipesButton from "../components/GenerateRecipesButton";

import MyFridgeListSkeleton from "../components/MyFridgeListSkeleton";
import ExpiringSoonCardSkeleton from "../components/ExpiringSoonCardSkeleton";

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  // Weryfikacja użytkownika
  if (error || !user) {
    redirect("/login");
  }

  const meta = user.user_metadata;

  const rawName =
    meta?.first_name ||
    meta?.full_name ||
    meta?.name;

  const firstName =
    typeof rawName === "string"
      ? rawName.trim().split(/\s+/)[0] || "chef"
      : "chef";

  return (
    <div className="p-4 md:p-8 w-full max-w-7xl mx-auto">

      {/* Responsywny nagłówek */}
      <header className="mb-6 md:mb-8">
        <p className="text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5 md:mb-2">
          • Less waste, more good
        </p>

        <h1 className="text-3xl md:text-4xl font-heading font-bold text-slate-800 mb-2">
          Good morning, {firstName}
        </h1>

        <p className="text-sm md:text-base text-slate-500 leading-relaxed">
          Here&apos;s what&apos;s fresh in your kitchen.
          Let&apos;s make the most of it.
        </p>
      </header>

      {/* Statystyki */}
      <div className="mb-8">
        <DashboardStats />
      </div>

      {/* Główny grid */}
      <div className="flex flex-col lg:grid lg:grid-cols-12 gap-6 lg:gap-8">

        {/* Lewa kolumna */}
        <div className="lg:col-span-8 min-w-0">
          <Suspense fallback={<MyFridgeListSkeleton />}>
            <MyFridgeList />
          </Suspense>
        </div>

        {/* Prawa kolumna */}
        <div className="lg:col-span-4 min-w-0 flex flex-col gap-6">

          <GenerateRecipesButton />

          <Suspense fallback={<ExpiringSoonCardSkeleton />}>
            <ExpiringSoonCard />
          </Suspense>

        </div>
      </div>
    </div>
  );
}