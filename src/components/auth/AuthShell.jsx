import { Moon, SunMedium } from "lucide-react";
import { useTheme } from "../../hooks/useTheme";

export default function AuthShell({ title, subtitle, children }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-mesh px-4 py-8 dark:bg-[#0A0A0A] sm:px-6 lg:px-8">
      <button
        type="button"
        className="fixed right-4 top-4 z-50 border border-black bg-white p-3 text-black transition dark:border-[#3A3A3A] dark:bg-[#111111] dark:text-white"
        onClick={toggleTheme}
      >
        {theme === "dark" ? <SunMedium size={18} /> : <Moon size={18} />}
      </button>
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl overflow-hidden border border-line bg-white dark:border-[#222222] dark:bg-[#111111] lg:grid-cols-[1.1fr_0.9fr]">
        <div className="relative hidden overflow-hidden bg-black p-12 text-white lg:block">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.18),transparent_32%),radial-gradient(circle_at_bottom,_rgba(255,255,255,0.1),transparent_35%)]" />
          <div className="relative flex h-full flex-col justify-between">
            <div>
              <span className="glass-chip border-white text-white">
                Elza Fashion
              </span>
              <h1 className="mt-8 max-w-md font-serif text-5xl font-bold leading-tight text-balance">
                Curated fashion looks with secure shopping flows.
              </h1>
              <p className="mt-6 max-w-md text-sm leading-7 text-white/70">
                Sign in to explore the dashboard, discover curated collections, and
                manage your cart in one place.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=700&q=80"
                alt="Fashion portrait"
                className="h-72 w-full object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=700&q=80"
                alt="Lifestyle portrait"
                className="mt-12 h-72 w-full object-cover"
              />
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center px-6 py-10 sm:px-10 lg:px-14">
          <div className="w-full max-w-md">
            <span className="glass-chip">Fashion storefront</span>
            <h2 className="mt-4 font-serif text-4xl font-bold text-[#0A0A0A] dark:text-white">
              {title}
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#6B6B6B] dark:text-[#CCCCCC]">
              {subtitle}
            </p>
            <div className="mt-8">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
