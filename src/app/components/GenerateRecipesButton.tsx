import Link from "next/link";

export default function GenerateRecipesButton() {
  return (
    <Link
      href="/recipes"
      className="bg-[#2d5a45] hover:bg-[#234735] text-white w-full rounded-2xl py-4 flex items-center justify-between px-6 transition-colors font-medium mt-1 shadow-sm"
    >
      <div className="flex items-center gap-2">
        <span>Generate Recipes</span>
      </div>

      <span>→</span>
    </Link>
  );
}