import { Link } from "react-router";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-12 border-t border-slate-700 bg-slate-950/70 text-slate-200">
      <div className="mx-auto grid w-[92%] max-w-7xl grid-cols-1 gap-8 py-10 md:grid-cols-3">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-50">Shoppex</h2>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
            E-commerce experience designed for fast discovery, smooth checkout,
            and products you actually want to keep.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-sky-300">
            Quick links
          </h3>
          <nav className="mt-3 flex flex-col gap-2 text-sm">
            <Link to="/" className="transition-colors hover:text-sky-300">
              Home
            </Link>
            <Link to="/shop" className="transition-colors hover:text-sky-300">
              Shop
            </Link>
            <Link to="/cart" className="transition-colors hover:text-sky-300">
              Cart
            </Link>
          </nav>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-sky-300">
            Highlights
          </h3>
          <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
            <span className="rounded-full border border-slate-600 bg-slate-800 px-3 py-1">
              Secure checkout
            </span>
            <span className="rounded-full border border-slate-600 bg-slate-800 px-3 py-1">
              Fast delivery
            </span>
            <span className="rounded-full border border-slate-600 bg-slate-800 px-3 py-1">
              Curated catalog
            </span>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-400">
        Copyright {year} Shoppex. Built with React and Tailwind.
      </div>
    </footer>
  );
}
