import ShopCard from "../components/ShopCard";
import useStore from "../utils/store";
import { useEffect, useMemo, useState } from "react";
import { Product } from "../types/types";

export default function Cart() {
  const [removedNotice, setRemovedNotice] = useState<string | null>(null);
  const {
    products,
    data,
    loading,
    error,
    fetchData,
    increment,
    decrement,
    decrementBy,
    addProduct,
    removeSingleProduct,
    removeAllByProduct,
  } = useStore();

  useEffect(() => {
    if (!data && !loading && !error) {
      fetchData();
    }
  }, [data, loading, error, fetchData]);

  useEffect(() => {
    if (!removedNotice) return;

    const timer = window.setTimeout(() => {
      setRemovedNotice(null);
    }, 2200);

    return () => window.clearTimeout(timer);
  }, [removedNotice]);

  const cartItems = useMemo(() => {
    if (!data) return [];

    const grouped = products.reduce<Record<number, number>>((acc, productId) => {
      acc[productId] = (acc[productId] || 0) + 1;
      return acc;
    }, {});

    return Object.entries(grouped)
      .map(([id, quantity]) => {
        const product = data.find((item) => item.id === Number(id));
        if (!product) return null;
        return { product, quantity };
      })
      .filter((item): item is { product: Product; quantity: number } => item !== null);
  }, [data, products]);

  const totalValue = useMemo(
    () => cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0),
    [cartItems],
  );

  const handleIncrease = (productId: number) => {
    addProduct(productId);
    increment();
  };

  const handleDecrease = (productId: number) => {
    removeSingleProduct(productId);
    decrement();
  };

  const handleRemoveAll = (productId: number, quantity: number) => {
    const removedItem = cartItems.find((item) => item.product.id === productId);
    if (removedItem) {
      setRemovedNotice(`${quantity}x ${removedItem.product.title} removed from cart`);
    }
    removeAllByProduct(productId);
    decrementBy(quantity);
  };

  return (
    <section className="mx-auto mt-24 w-[92%] max-w-7xl pb-10">
      {removedNotice && (
        <div className="fixed right-4 top-20 z-40 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800 shadow-md animate-[cartToastIn_200ms_ease-out]">
          {removedNotice}
        </div>
      )}

      <header className="mb-8 flex flex-col gap-2">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-100">Cart</h1>
        <p className="text-sm text-slate-300">
          Review your products and finish your purchase.
        </p>
      </header>

      {loading && <p className="text-slate-200">Loading cart details...</p>}
      {error && <p className="text-red-300">Unable to load cart details: {error}</p>}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px] lg:items-start">
        <div className="space-y-4">
          {cartItems.length < 1 ? (
            <div className="rounded-2xl border border-slate-700 bg-slate-900 p-8 text-center text-slate-300">
              Your cart is empty.
            </div>
          ) : (
            cartItems.map((item, index) => (
              <ShopCard
                product={item.product}
                quantity={item.quantity}
                key={item.product.id}
                index={index}
                onIncrease={handleIncrease}
                onDecrease={handleDecrease}
                onRemove={handleRemoveAll}
              />
            ))
          )}
        </div>

        <aside className="rounded-2xl border border-slate-700 bg-slate-900 p-6 text-slate-100 shadow-lg">
          <h2 className="mb-4 text-xl font-bold">Order Summary</h2>
          <div className="mb-6 space-y-2 text-sm text-slate-300">
            <div className="flex items-center justify-between">
              <span>Items</span>
              <span>{products.length}</span>
            </div>
            <div className="flex items-center justify-between text-base font-semibold text-slate-100">
              <span>Total</span>
              <span>R$ {totalValue.toFixed(2)}</span>
            </div>
          </div>

          <button
            type="button"
            className="w-full rounded-xl bg-sky-600 px-4 py-3 font-semibold text-white transition-colors hover:bg-sky-500 disabled:cursor-not-allowed disabled:bg-slate-700"
            disabled={cartItems.length < 1}
          >
            Continue to checkout
          </button>
        </aside>
      </div>
    </section>
  );
}
