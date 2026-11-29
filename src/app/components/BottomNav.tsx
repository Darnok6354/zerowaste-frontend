"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Heart,
  User,
  ChefHat,
  ShoppingCart,
} from "lucide-react";

const navItems = [
  { name: "Home", path: "/dashboard", icon: Home },
  { name: "Recipes", path: "/recipes", icon: ChefHat },
  { name: "Favorites", path: "/favorites", icon: Heart },
  { name: "List", path: "/shopping-list", icon: ShoppingCart },
  { name: "Profile", path: "/profile", icon: User },
];

export default function BottomNav() {
  const pathname = usePathname();

  const isActive = (path: string) =>
    pathname === path || pathname?.startsWith(`${path}/`);

  return (
    <nav className="fixed bottom-0 left-0 w-full bg-white border-t border-slate-100 z-50 md:hidden pb-[env(safe-area-inset-bottom)]">

      <div className="flex justify-around items-center h-16">

        {navItems.map((item) => {
          const active = isActive(item.path);
          const Icon = item.icon;

          return (
            <Link
              key={item.path}
              href={item.path}
              aria-current={active ? "page" : undefined}
              className={`flex flex-col items-center justify-center w-full transition-colors ${
                active
                  ? "text-emerald-800"
                  : "text-slate-400 hover:text-emerald-800"
              }`}
            >
              <Icon size={24} />

              <span className="text-[10px] mt-1 font-medium">
                {item.name}
              </span>
            </Link>
          );
        })}

      </div>
    </nav>
  );
}