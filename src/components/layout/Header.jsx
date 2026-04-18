import { Menu, MessageCircleMore, ShoppingCart, X } from "lucide-react";
import { useState } from "react";
import { NavLink, useNavigate, useSearchParams } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { whatsappNumber } from "../../utils/storeConfig";
import SearchBar from "../SearchBar";

const navigation = [
  { label: "Inicio", to: "/" },
  { label: "Productos", to: "/products" },
  { label: "Contacto", to: "/contact" },
];

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { totalItems } = useCart();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  function handleSearch(query) {
    navigate(query ? `/products?q=${encodeURIComponent(query)}` : "/products");
    setIsMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-surface-950/75 backdrop-blur-xl">
      <div className="shell-container">
        <div className="flex min-h-[84px] items-center gap-4">
          <NavLink to="/" className="shrink-0">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white shadow-lg shadow-brand-700/20">
                <img src="/logo.png" alt="GT Tecnology" className="h-full w-full object-cover scale-[1.05]" />
              </div>
              <div>
                <p className="font-display text-base font-bold tracking-tight text-white">
                  GT Tecnology
                </p>
                <p className="text-xs text-slate-400">Store</p>
              </div>
            </div>
          </NavLink>

          <div className="hidden flex-1 lg:block">
            <SearchBar
              initialValue={searchParams.get("q") ?? ""}
              onSearch={handleSearch}
            />
          </div>

          <nav className="hidden items-center gap-2 lg:flex">
            {navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm font-medium transition ${isActive
                    ? "bg-white/10 text-white"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-full bg-accent-whatsapp px-4 py-2 text-sm font-semibold text-white transition duration-300 hover:brightness-110 sm:inline-flex"
            >
              <MessageCircleMore className="mr-2 h-4 w-4" />
              Hablar por WhatsApp
            </a>

            <NavLink
              to="/cart"
              className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/10"
              aria-label="Carrito"
            >
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute -right-1 -top-1 inline-flex min-h-5 min-w-5 items-center justify-center rounded-full bg-brand-500 px-1 text-[11px] font-bold text-white">
                {totalItems}
              </span>
            </NavLink>

            <button
              type="button"
              onClick={() => setIsMenuOpen((open) => !open)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white lg:hidden"
              aria-label="Abrir menu"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {isMenuOpen ? (
          <div className="space-y-4 border-t border-white/10 py-4 lg:hidden">
            <SearchBar
              initialValue={searchParams.get("q") ?? ""}
              onSearch={handleSearch}
            />

            <div className="grid gap-2">
              {navigation.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setIsMenuOpen(false)}
                  className={({ isActive }) =>
                    `rounded-2xl px-4 py-3 text-sm font-medium transition ${isActive
                      ? "bg-white/10 text-white"
                      : "bg-white/5 text-slate-300"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-2xl bg-accent-whatsapp px-4 py-3 text-sm font-semibold text-white"
              >
                <MessageCircleMore className="mr-2 h-4 w-4" />
                Hablar por WhatsApp
              </a>
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}

export default Header;
