import CategorySection from "@/components/CategorySection";
import productdata from "@/data/productdata.json";
import { Product } from "@/types/types";

const Home = () => {
  const products = (productdata || []).reduce<Record<string, Product[]>>(
    (acc, item) => {
      if (!acc[item.category]) {
        acc[item.category] = [];
      }
      acc[item.category].push(item);
      return acc;
    },
    {},
  );

  if (!products || Object.keys(products).length === 0) {
    return <div>No products available</div>;
  }
  return (
    <div className="p-6">
      {Object.keys(products).map((cat) => (
        <CategorySection key={cat} title={cat} items={products[cat]} />
      ))}
    </div>
  );
};

export default Home;
