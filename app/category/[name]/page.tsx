import ProductCard from "@/components/ProductCard";
import productdata from "@/data/productdata.json";
import { Product } from "@/types/types";

const CategoryPage = async ({ params }: {params : Promise<{name:string}>}) => {
 const { name } = await params;
  const decodedName = decodeURIComponent(name);

  const items = productdata.filter(
    (c: Product) => c.category === decodedName
  );
  return (
     <div className="min-h-screen bg-[#080810] text-white">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-violet-700/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-0 w-100 h-100 bg-indigo-800/10 rounded-full blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #fff 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-14 pt-28 pb-24">
        <div className="mb-14">
          <p className="text-xs uppercase tracking-[0.25em] text-violet-400 mb-3">
            Collection
          </p>

          <div className="flex items-end justify-between gap-4 flex-wrap">
            <h1 className="text-5xl md:text-6xl font-black tracking-tight leading-none">
              {decodedName}
            </h1>

            <span className="text-sm text-zinc-500 border border-white/10 rounded-full px-4 py-1.5 bg-white/[0.03]">
              {items.length} item{items.length !== 1 ? "s" : ""}
            </span>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <div className="h-px w-16 bg-violet-500" />
            <div className="h-px flex-1 bg-white/5" />
          </div>
        </div>

        {items?.length === 0 && (
          <div className="flex flex-col items-center justify-center py-32 gap-4 text-center">
            <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-2xl">
              🔍
            </div>
            <p className="text-zinc-400 text-sm tracking-wide">
              No products found in this category.
            </p>
          </div>
        )}

        {items.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {items.map((item: Product, index: number) => (
              <div
                key={item.itemname}
                className="opacity-0 animate-[fadeSlideUp_0.4s_ease_forwards]"
                style={{ animationDelay: `${index * 60}ms` }}
              >
                <ProductCard item={item} />
              </div>
            ))}
          </div>
        )}

      </div>

      <style>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0);    }
        }
      `}</style>

    </div>
  );
};

export default CategoryPage;
