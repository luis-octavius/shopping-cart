import Carousel from "../components/Carousel";
import { imgs } from "../assets/imgs";
import { Link } from "react-router";
import { useEffect, useMemo } from "react";
import useStore from "../utils/store";

export default function HomePage() {
  const { data, loading, error, fetchData } = useStore();

  useEffect(() => {
    if (!data && !loading && !error) {
      fetchData();
    }
  }, [data, loading, error, fetchData]);

  const featuredCategories = useMemo(() => {
    if (!data) return [];

    const grouped = data.reduce<Record<string, { count: number; total: number }>>(
      (acc, item) => {
        if (!acc[item.category]) {
          acc[item.category] = { count: 0, total: 0 };
        }
        acc[item.category].count += 1;
        acc[item.category].total += item.price;
        return acc;
      },
      {},
    );

    return Object.entries(grouped)
      .map(([category, info]) => ({
        category,
        count: info.count,
        averagePrice: info.total / info.count,
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 4);
  }, [data]);

  return (
    <main className="mx-auto mt-20 w-[92%] max-w-6xl pb-12 text-slate-100">
      <section className="mb-10 grid items-center gap-8 rounded-3xl border border-slate-700 bg-slate-900/80 p-8 shadow-lg md:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="mb-3 inline-flex rounded-full border border-sky-500/40 bg-sky-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-sky-300">
            New collection available
          </p>
          <h1 className="text-4xl font-extrabold leading-tight text-slate-50 md:text-5xl">
            Shoppex brings curated essentials for your everyday style.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
            Explore products selected for quality, design and value. Fast delivery,
            smart prices, and a cleaner shopping experience from start to checkout.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/shop"
              className="rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-500"
            >
              Explore catalog
            </Link>
            <Link
              to="/cart"
              className="rounded-xl border border-slate-500 px-5 py-3 text-sm font-semibold text-slate-100 transition-colors hover:bg-slate-800"
            >
              Go to cart
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-slate-700 bg-slate-800 p-4">
            <p className="text-xs uppercase tracking-wide text-slate-400">Shipping</p>
            <p className="mt-2 text-2xl font-bold text-slate-100">24h</p>
          </div>
          <div className="rounded-2xl border border-slate-700 bg-slate-800 p-4">
            <p className="text-xs uppercase tracking-wide text-slate-400">Products</p>
            <p className="mt-2 text-2xl font-bold text-slate-100">+200</p>
          </div>
          <div className="rounded-2xl border border-slate-700 bg-slate-800 p-4">
            <p className="text-xs uppercase tracking-wide text-slate-400">Support</p>
            <p className="mt-2 text-2xl font-bold text-slate-100">7 days</p>
          </div>
          <div className="rounded-2xl border border-slate-700 bg-slate-800 p-4">
            <p className="text-xs uppercase tracking-wide text-slate-400">Rating</p>
            <p className="mt-2 text-2xl font-bold text-slate-100">4.9/5</p>
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-slate-700 bg-slate-900/70 p-5">
        <h2 className="mb-4 text-center text-xl font-bold text-slate-100">
          Featured highlights
        </h2>
        <div className="mx-auto w-full max-w-3xl">
          <Carousel imgs={imgs as string[]} />
        </div>
      </section>

      <section className="mt-10 rounded-3xl border border-slate-700 bg-slate-900/70 p-6">
        <div className="mb-5 flex items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-slate-100">Trending categories</h2>
          <Link
            to="/shop"
            className="text-sm font-semibold text-sky-300 transition-colors hover:text-sky-200"
          >
            View all products
          </Link>
        </div>

        {loading && (
          <p className="rounded-xl border border-slate-700 bg-slate-800/70 p-4 text-sm text-slate-300">
            Loading featured categories...
          </p>
        )}

        {error && (
          <p className="rounded-xl border border-red-400/40 bg-red-500/10 p-4 text-sm text-red-200">
            Unable to load category highlights right now.
          </p>
        )}

        {!loading && !error && featuredCategories.length > 0 && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featuredCategories.map((item) => (
              <Link
                key={item.category}
                to="/shop"
                className="rounded-2xl border border-slate-700 bg-slate-800/80 p-4 transition-all hover:-translate-y-1 hover:border-sky-400/60 hover:bg-slate-800"
              >
                <p className="mb-2 line-clamp-2 text-base font-semibold text-slate-100">
                  {item.category}
                </p>
                <p className="text-xs uppercase tracking-wide text-slate-400">
                  {item.count} products
                </p>
                <p className="mt-2 text-sm font-semibold text-sky-300">
                  Avg: R$ {item.averagePrice.toFixed(2)}
                </p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
