import productdata from "@/data/productdata.json";
import Image from "next/image";

const ProductDetails = async ({ params }: {params : Promise<{name:string}>}) => {
  const { name } = await params;

  const item = productdata.find(
    (p) => p?.itemname === decodeURIComponent(name),
  );

  if (!item)
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0a0f]">
        <p className="text-zinc-400 text-lg tracking-widest uppercase">
          Item not found
        </p>
      </div>
    );

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-violet-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-indigo-500/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 lg:px-16 pt-28 pb-20">
        <p className="text-xs text-zinc-500 uppercase tracking-[0.2em] mb-10">
          {item?.category} &nbsp;/&nbsp;{" "}
          <span className="text-violet-400">{item?.itemname}</span>
        </p>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="group relative">
            <div className="absolute -inset-px rounded-2xl bg-linear-to-br from-violet-500/40 via-transparent to-indigo-500/20" />
            <div className="relative rounded-2xl overflow-hidden bg-zinc-900 h-105">
              <Image
                src={item?.image}
                alt={item?.itemname}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
            </div>

            <span className="absolute top-4 left-4 text-[10px] uppercase tracking-widest bg-black/60 backdrop-blur-sm border border-violet-500/30 text-violet-300 px-3 py-1 rounded-full">
              {item?.category}
            </span>
          </div>

          <div className="flex flex-col gap-8 pt-2">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight text-white">
                {item?.itemname}
              </h1>
              <div className="mt-3 h-px w-16 bg-linear-to-r from-violet-500 to-transparent" />
            </div>

            <ul className="space-y-3">
              {item?.itemprops?.map((p, index) => (
                <li
                  key={index}
                  className="flex justify-between items-center px-5 py-3 rounded-xl
                             bg-white/3 border border-white/6
                             hover:border-violet-500/30 hover:bg-violet-500/5
                             transition-all duration-200"
                >
                  <span className="text-sm text-zinc-400">{p.label}</span>
                  <span className="text-sm font-semibold text-zinc-100">
                    {p.value}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
