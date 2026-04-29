"use client";
import { Product } from "@/types/types";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

const ProductCard = ({ item }: { item: Product }) => {
  const router = useRouter();
  const [imgSrc, setImgSrc] = useState(item.image);

  return (
    <div
      onClick={() =>
        router.push(`/productdetails/${encodeURIComponent(item.itemname)}`)
      }
      className="group relative cursor-pointer rounded-2xl overflow-hidden
                 bg-zinc-900 border border-white/6
                 hover:border-violet-500/40 hover:shadow-[0_0_30px_-5px_rgba(139,92,246,0.25)]
                 transition-all duration-300"
    >
      <div className="relative h-56 w-full overflow-hidden bg-zinc-800">
        <Image
          src={imgSrc}
          alt={item.itemname}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          onError={() => setImgSrc("/fallback.png")}
        />

        <div className="absolute inset-0 bg-linear-to-t from-zinc-900 via-transparent to-transparent" />

        <div className="absolute inset-0 bg-violet-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <span
          className="absolute top-3 right-3 w-7 h-7 rounded-full
                         bg-violet-600 flex items-center justify-center text-xs
                         opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0
                         transition-all duration-300"
        >
          ↗
        </span>
      </div>

      <div className="px-4 py-4">
        <h3
          className="font-semibold text-[15px] text-zinc-100 leading-snug
                       group-hover:text-violet-300 transition-colors duration-200 truncate"
        >
          {item?.itemname}
        </h3>

        <div
          className="mt-1.5 h-px w-0 group-hover:w-full
                        bg-linear-to-r from-violet-500 to-transparent
                        transition-all duration-500"
        />
      </div>
    </div>
  );
};

export default ProductCard;
