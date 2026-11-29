import { Clock } from "lucide-react";
import {
  getDaysUntilExpiration,
  formatDaysLeft,
} from "@/app/utils/dateutils";

import ExpiringProductImage from "./ExpiringProductImage";
import { getDashboardProducts } from "../lib/dashboard-data";

export default async function ExpiringSoonCard() {
  try {
    const products = await getDashboardProducts();

    const expiringProducts = products
      .filter(
        (product) =>
          product.lifecycleStatus !== "CONSUMED" &&
          product.lifecycleStatus !== "WASTED"
      )
      .map((product) => ({
        ...product,
        daysLeft: getDaysUntilExpiration(
          product.expirationDate
        ),
      }))
      .filter(
        (product) =>
          product.daysLeft !== null &&
          product.daysLeft >= 0 &&
          product.daysLeft <= 2
      )
      .sort(
        (a, b) =>
          (a.daysLeft ?? 999) - (b.daysLeft ?? 999)
      );

    // Brak produktów z krótką datą ważności
    if (expiringProducts.length === 0) {
      return null;
    }

    return (
      <div className="bg-[#fff9eb] border border-[#f5e6c7] rounded-3xl p-6 shadow-sm mb-6 flex flex-col">

        {/* Nagłówek */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="text-[#a3794b]">
              <Clock size={24} strokeWidth={2} />
            </div>

            <h3 className="text-xl font-bold text-[#805828]">
              Expiring soon
            </h3>
          </div>

          <div className="bg-white border border-[#f5e6c7] text-[#a3794b] text-xs font-bold px-2.5 py-1 rounded-md">
            {expiringProducts.length}
          </div>
        </div>

        <p className="text-[#966b39] text-sm mb-5 pr-4">
          A little love before it&apos;s too late.
          Let&apos;s put these ingredients to good use.
        </p>

        {/* Lista produktów */}
        <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-x-visible md:max-h-[420px] md:overflow-y-auto pb-4 md:pb-1 mb-2 snap-x md:snap-none hide-scrollbar">

          {expiringProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white border border-[#f5e6c7] rounded-2xl p-3.5 min-w-[160px] md:min-w-0 md:w-full shrink-0 flex items-center gap-3 snap-start shadow-sm"
            >
              {/* Zdjęcie */}
              <div className="w-10 h-10 rounded-xl border border-slate-100 bg-white shrink-0 overflow-hidden">
                <ExpiringProductImage
                  imageUrl={product.imageUrl}
                  name={product.name}
                />
              </div>

              {/* Informacje o produkcie */}
              <div className="flex flex-col min-w-0 flex-1">

                <p className="font-bold text-sm text-slate-800 leading-tight mb-0.5 truncate max-w-[90px] md:max-w-none">
                  {product.name}
                </p>

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1.5 mt-0.5">

                  <p className="text-[11px] text-slate-500">
                    {product.quantity}{" "}
                    {product.unit.toLowerCase()} left
                  </p>

                  <div className="text-[10px] font-bold px-2 py-0.5 rounded-md w-fit bg-[#fff9eb] text-[#a3794b]">
                    {formatDaysLeft(product.daysLeft)}
                  </div>

                </div>
              </div>
            </div>
          ))}

        </div>

        {/* Stopka */}
        <p className="text-center text-[10px] text-[#a3794b] mt-4 font-medium uppercase tracking-wider">
          Good food deserves a second chance.
        </p>
      </div>
    );

  } catch (error) {
    console.error("Expiring products error:", error);

    return (
      <div className="bg-[#fff9eb] border border-[#f5e6c7] rounded-3xl p-6 shadow-sm mb-6">

        <div className="flex items-center gap-3 mb-3">
          <Clock
            size={24}
            className="text-[#a3794b]"
          />

          <h3 className="text-xl font-bold text-[#805828]">
            Expiring soon
          </h3>
        </div>

        <p className="text-sm text-[#966b39]">
          Unable to load expiring products.
          Please try again later.
        </p>

      </div>
    );
  }
}