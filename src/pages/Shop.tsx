import { useEffect, useMemo, useState } from "react";
import Card from "../components/Card";
import ProductModal from "../components/ProductModal";
import useStore from "../utils/store";
import { Product } from "../types/types";

export default function Shop() {
  const { data, loading, error, fetchData } = useStore();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("all");

  useEffect(() => {
    if (!data && !loading && !error) {
      fetchData();
    }
  }, [data, loading, error, fetchData]);

  const categories = useMemo(() => {
    if (!data) return [];
    return [...new Set(data.map((item) => item.category))].sort();
  }, [data]);

  const filteredProducts = useMemo(() => {
    if (!data) return [];
    if (selectedCategory === "all") return data;
    return data.filter((item) => item.category === selectedCategory);
  }, [data, selectedCategory]);

  return (
    <>
      <div className="mx-10 my-6 rounded-2xl border border-slate-700 bg-slate-900/70 p-4">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h1 className="text-xl font-bold text-slate-100">Filter by category</h1>
          <p className="text-xs uppercase tracking-wide text-slate-400">
            {selectedCategory === "all" ? "All products" : selectedCategory}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              selectedCategory === "all"
                ? "bg-sky-600 text-white"
                : "border border-slate-600 bg-slate-800 text-slate-200 hover:bg-slate-700"
            }`}
            onClick={() => setSelectedCategory("all")}
          >
            All
          </button>
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                selectedCategory === category
                  ? "bg-sky-600 text-white"
                  : "border border-slate-600 bg-slate-800 text-slate-200 hover:bg-slate-700"
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
      {loading && <p>Loading products...</p>}
      {error && <p>Unable to load products: {error}</p>}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mx-10">
        {filteredProducts.map((item) => (
          <Card
            product={item as Product}
            key={item.id}
            onOpen={(product) => setSelectedProduct(product)}
          />
        ))}
      </div>

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </>
  );
}
