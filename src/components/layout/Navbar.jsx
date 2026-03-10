import { Dialog } from "@headlessui/react";
import {
  Menu,
  Moon,
  ShoppingBag,
  SunMedium,
  User,
  X,
} from "lucide-react";
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { NAV_LINKS, ROUTES } from "../../constants/routes";
import { useCart } from "../../hooks/useCart";
import { useTheme } from "../../hooks/useTheme";

function NavItems({ onNavigate }) {
  return NAV_LINKS.map((link) => (
    <NavLink
      key={link.to}
      to={link.to}
      onClick={onNavigate}
      className={({ isActive }) =>
        `border-b pb-1 text-xs font-medium uppercase tracking-[0.24em] transition ${
          isActive
            ? "border-black text-black dark:border-white dark:text-white"
            : "border-transparent text-[#6B6B6B] hover:border-black hover:text-black dark:text-[#CCCCCC] dark:hover:border-white dark:hover:text-white"
        }`
      }
    >
      {link.label}
    </NavLink>
  ));
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const { cartCount } = useCart();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 py-4 sm:px-6 lg:px-8">
      <div className="container-shell border-b border-[#E8E8E8] bg-white px-5 py-4 dark:border-[#1F1F1F] dark:bg-[#0A0A0A]">
        <div className="flex items-center justify-between gap-4">
          <button
            className="flex items-center gap-3"
            onClick={() => navigate(ROUTES.dashboard)}
          >
            <span className="font-serif text-lg font-bold tracking-[0.28em] text-black dark:text-white">
              ELZA
            </span>
          </button>

          <nav className="hidden items-center gap-8 lg:flex">
            <NavItems />
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <button
              className="p-1 text-black transition dark:text-white"
              onClick={toggleTheme}
            >
              {theme === "dark" ? <SunMedium size={18} /> : <Moon size={18} />}
            </button>
            <button
              className="p-1 text-black transition dark:text-white"
              onClick={() => navigate(ROUTES.profile)}
            >
              <User size={18} />
            </button>
            <button
              className="relative p-1 text-black transition dark:text-white"
              onClick={() => navigate(ROUTES.cart)}
            >
              <ShoppingBag size={18} />
              {cartCount > 0 ? (
                <span className="absolute -right-2 -top-2 inline-flex min-w-5 items-center justify-center border border-black bg-black px-1 py-0.5 text-[10px] font-medium text-white dark:border-white dark:bg-white dark:text-black">
                  {cartCount}
                </span>
              ) : null}
            </button>
          </div>

          <div className="flex items-center gap-3 lg:hidden">
            <button
              className="relative p-1 text-black dark:text-white"
              onClick={() => navigate(ROUTES.cart)}
            >
              <ShoppingBag size={18} />
              {cartCount > 0 ? (
                <span className="absolute -right-2 -top-2 inline-flex min-w-5 items-center justify-center border border-black bg-black px-1 py-0.5 text-[10px] font-medium text-white dark:border-white dark:bg-white dark:text-black">
                  {cartCount}
                </span>
              ) : null}
            </button>
            <button
              className="p-1 text-black dark:text-white"
              onClick={() => setIsOpen(true)}
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </div>

      <Dialog open={isOpen} onClose={setIsOpen} className="relative z-50 lg:hidden">
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" aria-hidden="true" />
        <div className="fixed inset-y-0 left-0 flex w-full max-w-xs">
          <Dialog.Panel className="flex w-full flex-col bg-white p-6 dark:bg-[#0A0A0A]">
            <div className="flex items-center justify-between">
              <span className="font-serif text-lg font-bold tracking-[0.28em]">ELZA</span>
              <button onClick={() => setIsOpen(false)}>
                <X size={20} />
              </button>
            </div>
            <div className="mt-10 flex flex-col gap-5">
              <NavItems onNavigate={() => setIsOpen(false)} />
            </div>
            <div className="mt-10 flex flex-col gap-3">
              <button
                className="border border-black px-4 py-3 text-xs font-medium uppercase tracking-[0.22em] text-black dark:border-[#3A3A3A] dark:text-white"
                onClick={() => {
                  toggleTheme();
                  setIsOpen(false);
                }}
              >
                {theme === "dark" ? "Light mode" : "Dark mode"}
              </button>
              <button
                className="border border-black bg-black px-4 py-3 text-xs font-medium uppercase tracking-[0.22em] text-white dark:border-white dark:bg-white dark:text-black"
                onClick={() => {
                  setIsOpen(false);
                  navigate(ROUTES.profile);
                }}
              >
                Profile
              </button>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </header>
  );
}
