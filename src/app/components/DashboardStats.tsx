import { Suspense, type ReactNode } from "react";
import { Refrigerator, Clock, Leaf } from "lucide-react";
import { getDaysUntilExpiration } from "@/app/utils/dateutils";
import { API_URL } from "../lib/api";
import {
  getAccessToken,
  getDashboardProducts,
} from "../lib/dashboard-data";

type Product = {
  lifecycleStatus?: string;
  expirationDate: Parameters<typeof getDaysUntilExpiration>[0];
};

type ProductsStats = {
  totalItems: number;
  expiringSoonCount: number;
};

// Pobranie tokenu użytkownika


// Pobieranie statystyk produktów
async function getProductsStats(): Promise<ProductsStats | null> {
  try {
    const products = await getDashboardProducts();

    let totalItems = 0;
    let expiringSoonCount = 0;

    for (const product of products) {
      if (
        product.lifecycleStatus === "CONSUMED" ||
        product.lifecycleStatus === "WASTED"
      ) {
        continue;
      }

      const daysLeft = getDaysUntilExpiration(
        product.expirationDate
      );

      if (daysLeft !== null && daysLeft < 0) {
        continue;
      }

      totalItems++;

      if (
        daysLeft !== null &&
        daysLeft >= 0 &&
        daysLeft <= 2
      ) {
        expiringSoonCount++;
      }
    }

    return {
      totalItems,
      expiringSoonCount,
    };

  } catch (error) {
    console.error("Products statistics error:", error);
    return null;
  }
}

// Pobieranie statystyk miesięcznych
async function getMonthlyStats(
  tokenPromise: Promise<string | undefined>
): Promise<number | null> {
  try {
    const token = await tokenPromise;

    if (!token) return null;

    const response = await fetch(
      `${API_URL}/api/statistics/monthly`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      }
    );

    if (!response.ok) {
      throw new Error(`Statistics API: ${response.status}`);
    }

    const stats = await response.json();

    return typeof stats.totalConsumedItems === "number"
      ? stats.totalConsumedItems
      : null;

  } catch (error) {
    console.error("Monthly statistics error:", error);
    return null;
  }
}

// Skeleton pojedynczej wartości
function StatValueSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading statistic"
      className="h-9 w-14 bg-slate-200 rounded-lg
                 animate-pulse mb-1"
    />
  );
}

// Wyświetlanie wartości statystyki
function StatNumber({ value }: { value: number | null }) {
  return (
    <p
      className="text-3xl font-bold text-slate-800
                 font-heading mb-1"
      title={value === null ? "Data unavailable" : undefined}
    >
      {value ?? "—"}
    </p>
  );
}

// Asynchroniczny komponent statystyk produktów
async function ProductStatValue({
  promise,
  field,
}: {
  promise: Promise<ProductsStats | null>;
  field: keyof ProductsStats;
}) {
  const stats = await promise;

  return <StatNumber value={stats?.[field] ?? null} />;
}

// Asynchroniczny komponent statystyk miesięcznych
async function MonthlyStatValue({
  promise,
}: {
  promise: Promise<number | null>;
}) {
  const value = await promise;

  return <StatNumber value={value} />;
}

// Wspólny wygląd karty statystyki
function StatCard({
  icon,
  iconClassName,
  title,
  description,
  children,
}: {
  icon: ReactNode;
  iconClassName: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <div
      className="bg-white border border-slate-100
                 rounded-2xl p-5 flex flex-col
                 justify-between shadow-sm"
    >
      <div
        className={`${iconClassName} p-2 rounded-xl
                    w-fit mb-4`}
      >
        {icon}
      </div>

      <div>
        <p className="text-xs text-slate-500 font-medium mb-1">
          {title}
        </p>

        {children}

        <p className="text-[10px] text-slate-400">
          {description}
        </p>
      </div>
    </div>
  );
}

// Główny komponent - nie jest już async!
export default function DashboardStats() {

  // Rozpoczynamy pobieranie sesji
  const tokenPromise = getAccessToken();

  // Rozpoczynamy oba zapytania bez await
  const productsPromise = getProductsStats();
  const monthlyPromise = getMonthlyStats(tokenPromise);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">

      {/* Karta 1 */}
      <StatCard
        icon={<Refrigerator size={24} strokeWidth={2} />}
        iconClassName="bg-emerald-50 text-emerald-700"
        title="Items in your fridge"
        description="fresh possibilities"
      >
        <Suspense fallback={<StatValueSkeleton />}>
          <ProductStatValue
            promise={productsPromise}
            field="totalItems"
          />
        </Suspense>
      </StatCard>

      {/* Karta 2 */}
      <StatCard
        icon={<Clock size={24} strokeWidth={2} />}
        iconClassName="bg-orange-50 text-orange-600"
        title="Need a little love"
        description="expiring soon"
      >
        <Suspense fallback={<StatValueSkeleton />}>
          <ProductStatValue
            promise={productsPromise}
            field="expiringSoonCount"
          />
        </Suspense>
      </StatCard>

      {/* Karta 3 */}
      <StatCard
        icon={<Leaf size={24} strokeWidth={2} />}
        iconClassName="bg-emerald-50 text-emerald-700"
        title="Food saved this month"
        description="items consumed"
      >
        <Suspense fallback={<StatValueSkeleton />}>
          <MonthlyStatValue promise={monthlyPromise} />
        </Suspense>
      </StatCard>

    </div>
  );
}