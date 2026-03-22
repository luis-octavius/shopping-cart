import { useEffect } from "react";
import useStore from "../utils/store";
import { Product } from "../types/types";

interface ProductModalProps {
  product: Product;
  onClose: () => void;
}

const shopAdd = new URL("../assets/shopping-cart-add.svg", import.meta.url).href;

export default function ProductModal({ product, onClose }: ProductModalProps) {
  const { increment, addProduct } = useStore();

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4"
      onClick={onClose}
      role="presentation"
    >
      <section
        className="w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={product.title}
      >
        <div className="grid grid-cols-1 gap-0 md:grid-cols-2">
          <div className="flex items-center justify-center bg-slate-100 p-6">
            <img
              src={product.image}
              alt={product.title}
              className="h-72 w-full object-contain"
            />
          </div>

          <div className="flex flex-col gap-4 p-6">
            <div className="flex items-start justify-between gap-4">
              <h2 className="text-2xl font-bold leading-tight text-slate-900">
                {product.title}
              </h2>
              <button
                type="button"
                className="rounded-md border border-slate-200 px-2 py-1 hover:cursor-pointer text-sm text-slate-600 transition-colors hover:bg-slate-100"
                onClick={onClose}
                aria-label="Close product details"
              >
                X
              </button>
            </div>

            <div className="flex items-center justify-between rounded-xl bg-slate-100 p-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Price
                </p>
                <p className="text-xl font-bold text-slate-900">R$ {product.price}</p>
              </div>
              <div className="text-right">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Rating
                </p>
                <p className="text-xl font-bold text-slate-900">{product.rating.rate}</p>
              </div>
            </div>

            <p className="max-h-56 overflow-y-auto pr-1 text-sm leading-relaxed text-slate-700">
              {product.description}
            </p>

            <button
              type="button"
              className="mt-auto hover:cursor-pointer inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 font-semibold text-white transition-colors hover:bg-slate-700"
              onClick={() => {
                increment();
                addProduct(product.id);
              }}
            >
              <img src={shopAdd} alt="Add to cart" className="h-5 w-5 invert" />
              Add to cart
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
