import useStore from "../utils/store";
import { Product } from "../types/types";

const shopAdd = new URL("../assets/shopping-cart-add.svg", import.meta.url).href;

interface CardProps {
  product: Product;
  onOpen: (product: Product) => void;
}

export default function Card({ product, onOpen }: CardProps) {
  const { increment, addProduct } = useStore();

  return (
    <article
      className="flex h-full w-full max-w-sm cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
      onClick={() => onOpen(product)}
    >
      <h3 className="mb-3 min-h-16 text-lg text-center font-bold leading-tight text-slate-800">
        {product.title}
      </h3>

      <div className="mb-4 flex h-52 items-center justify-center rounded-xl bg-slate-50 p-3">
        <img
          className="h-full w-full object-contain"
          src={product.image}
          alt={product.title}
        />
      </div>

      <div className="mb-4 flex w-full items-center justify-between gap-3 rounded-xl bg-gray-200 p-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Price
          </p>
          <p className="text-lg font-bold text-slate-900">R$ {product.price}</p>
        </div>

        <div className="min-w-0 text-right">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Rating
          </p>
          <p className="text-lg font-bold text-slate-900">{product.rating.rate}</p>
        </div>

        <img
          className="h-10 w-10 cursor-pointer rounded-full border border-slate-200 bg-white p-1 transition-transform duration-200 hover:scale-110"
          src={shopAdd}
          alt="cart with plus sign"
          aria-label="Add to Cart"
          data-testid="add-button"
          onClick={(event) => {
            event.stopPropagation();
            increment();
            addProduct(product.id);
          }}
        />
      </div>

      <div className="h-24 min-w-0 overflow-hidden text-sm leading-relaxed text-slate-600">
        <p className="wrap-break-word">{product.description}</p>
      </div>
    </article>
  );
}
