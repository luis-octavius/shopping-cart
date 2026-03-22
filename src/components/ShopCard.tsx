import { Product } from "../types/types";

interface ShopCardProps {
  product: Product;
  quantity: number;
  index: number;
  onIncrease: (productId: number) => void;
  onDecrease: (productId: number) => void;
  onRemove: (productId: number, quantity: number) => void;
}

export default function ShopCard({
  product,
  quantity,
  index,
  onIncrease,
  onDecrease,
  onRemove,
}: ShopCardProps) {
  const subtotal = product.price * quantity;

  return (
    <article
      className="grid w-full grid-cols-1 gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md md:grid-cols-[110px_1fr_auto] md:items-center animate-[cartItemIn_320ms_ease-out] [animation-fill-mode:both]"
      style={{ animationDelay: `${Math.min(index * 50, 250)}ms` }}
    >
      <div className="flex h-28 w-full items-center justify-center rounded-xl bg-slate-50 p-2">
        <img
          className="h-full w-full object-contain"
          src={product.image}
          alt={product.title}
        />
      </div>

      <div className="min-w-0">
        <h3 className="mb-2 line-clamp-2 text-lg font-bold text-slate-800">
          {product.title}
        </h3>
        <p className="text-sm text-slate-500">R$ {product.price.toFixed(2)} each</p>
        <p className="mt-1 text-sm font-semibold text-slate-700">
          Subtotal: R$ {subtotal.toFixed(2)}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3 md:justify-end">
        <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 p-1">
          <button
            type="button"
            className="h-8 w-8 rounded-lg text-lg font-semibold text-slate-700 transition-colors hover:bg-slate-200"
            onClick={() => onDecrease(product.id)}
            aria-label={`Decrease quantity of ${product.title}`}
            disabled={quantity <= 1}
          >
            -
          </button>
          <span className="w-10 text-center text-sm font-semibold text-slate-800">
            {quantity}
          </span>
          <button
            type="button"
            className="h-8 w-8 rounded-lg text-lg font-semibold text-slate-700 transition-colors hover:bg-slate-200"
            onClick={() => onIncrease(product.id)}
            aria-label={`Increase quantity of ${product.title}`}
          >
            +
          </button>
        </div>

        <button
          type="button"
          className="rounded-xl border border-red-200 px-3 py-2 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50"
          onClick={() => onRemove(product.id, quantity)}
        >
          Remove
        </button>
      </div>
    </article>
  );
}
