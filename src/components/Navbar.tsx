import { Link } from "react-router";
import useStore from "../utils/store";

const shopImg = new URL("../assets/shopping-cart-add.svg", import.meta.url).href;
const shopBagImg = new URL("../assets/shopping-bag.svg", import.meta.url).href;

export default function Navbar() {
  const { count } = useStore();

  return (
    <nav className="fixed top-0 z-20 flex h-16 w-full items-center justify-around bg-white px-4 shadow-md sm:px-8">
      <div className="flex items-center">
        <Link
          to="/"
          className="flex items-center gap-2 no-underline transition-opacity hover:opacity-80"
        >
          <img src={shopBagImg} alt="Store icon" className="h-9 w-9" />
          <h1 className="text-2xl font-extrabold italic tracking-tight text-(--color-secondary)">
            Shoppex
          </h1>
        </Link>
      </div>

      <div>
        <Link
          to="/shop"
          className="text-lg font-bold text-(--color-secondary) transition-colors hover:text-(--color-third)"
        >
          Shop
        </Link>
      </div>

      <div>
        <Link
          to="/cart"
          className="relative flex items-center justify-center rounded-full p-1 transition-transform hover:scale-105"
        >
          <img
            src={shopImg}
            aria-label="Number of items in Cart"
            alt="Cart with counter"
            className="h-10 w-10"
          />
          {count > 0 && (
            <div
              className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs font-semibold text-white"
              aria-label="Count of Cart items"
              data-testid="cart-count"
            >
              {count}
            </div>
          )}
        </Link>
      </div>
    </nav>
  );
}
