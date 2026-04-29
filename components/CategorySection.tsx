"use client";
import { useRouter } from "next/navigation";
import ProductCard from "./ProductCard";
import { Product } from "@/types/types";

const CategorySection = ({
  title,
  items,
}: {
  title: string;
  items: Product[];
}) => {
  const router = useRouter();

  return (
    <div className="mb-20">
      <div className="flex items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-4 min-w-0">
          <div className="hidden sm:block w-1 h-8 rounded-full bg-linear-to-b from-violet-400 to-indigo-600 shrink-0" />

          <div className="min-w-0">
            <h2 className="text-2xl md:text-3xl font-bold text-white truncate">
              {title}
            </h2>
          </div>
        </div>

        <button
          onClick={() => router.push(`/category/${title}`)}
          className="group shrink-0 flex items-center gap-2 text-xs font-semibold
                     uppercase tracking-widest text-zinc-400
                     border border-white/10 rounded-full px-4 py-2
                     bg-white/3 hover:bg-violet-600/20 hover:border-violet-500/50
                     hover:text-violet-300 transition-all duration-200 cursor-pointer"
        >
          View All
          <span className="transition-transform duration-200 group-hover:translate-x-1">
            →
          </span>
        </button>
      </div>

      <div className="flex items-center gap-3 mb-8">
        <div className="h-px w-10 bg-violet-500/60" />
        <div className="h-px flex-1 bg-white/5" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {items?.slice(0, 4).map((item, index) => (
          <div
            key={item?.itemname}
            className="opacity-0 animate-[fadeSlideUp_0.4s_ease_forwards]"
            style={{ animationDelay: `${index * 70}ms` }}
          >
            <ProductCard item={item} />
          </div>
        ))}
      </div>

      <style>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0);    }
        }
      `}</style>
    </div>
  );
};

export default CategorySection;
