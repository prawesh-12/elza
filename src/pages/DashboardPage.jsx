import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Headphones,
  Star,
  Truck,
} from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import PageWrapper from "../components/layout/PageWrapper";
import ProductCard from "../components/products/ProductCard";
import ProductGrid from "../components/products/ProductGrid";
import Avatar from "../components/ui/Avatar";
import Button from "../components/ui/Button";
import SectionHeader from "../components/ui/SectionHeader";
import {
  categoryItems,
  collectionItems,
  connectImages,
  heroImages,
  testimonials,
  whyChooseUsItems,
} from "../constants/mockData";
import { ROUTES } from "../constants/routes";
import { useAuth } from "../hooks/useAuth";
import { useCart } from "../hooks/useCart";
import { useProducts } from "../hooks/useProducts";

const iconMap = { Truck, Headphones, Star, BadgeCheck };

export default function DashboardPage() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { addToCart } = useCart();
  const { items, loading } = useProducts({ pageSize: 8 });
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const seasonalRef = useRef(null);

  const bestSellers = useMemo(() => items.slice(0, 3), [items]);
  const seasonalPicks = useMemo(() => items.slice(0, 4), [items]);
  const bestOffers = useMemo(() => items.slice(4, 8), [items]);

  const scrollSeasonal = (direction) => {
    seasonalRef.current?.scrollBy({ left: direction * 320, behavior: "smooth" });
  };

  return (
    <PageWrapper>
      <section className="section-shell">
        <div className="container-shell hero-orbit relative overflow-hidden border border-line px-6 py-10 dark:border-[#2A2A2A] dark:bg-[#161616] dark:[background-image:none] sm:px-10 lg:px-14 lg:py-14">
          <div className="relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <span className="glass-chip">New season collection</span>
              <h1 className="mt-6 max-w-xl font-serif text-5xl font-bold leading-tight text-balance text-[#0A0A0A] dark:text-white sm:text-6xl">
                You can feel <span className="text-[#0A0A0A] dark:text-white">fashion</span> sense.
              </h1>
              <p className="mt-5 max-w-lg text-sm leading-7 text-[#6B6B6B] dark:text-[#888888]">
                Explore the latest accessories, layers, and statement pieces from a
                boutique-style dashboard inspired by editorial storefronts.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button size="lg" onClick={() => navigate(ROUTES.products)}>
                  Shop Now
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() =>
                    document.getElementById("popular-categories")?.scrollIntoView()
                  }
                >
                  Learn More
                </Button>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-[1.1fr_0.9fr]">
              <img
                src={heroImages[0].src}
                alt={heroImages[0].alt}
                className="h-[21rem] w-full object-cover sm:h-[26rem]"
              />
              <div className="grid gap-4">
                {heroImages.slice(1).map((image) => (
                  <img
                    key={image.id}
                    src={image.src}
                    alt={image.alt}
                    className="h-[12.5rem] w-full object-cover"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>


      <section id="popular-categories" className="section-shell dark:bg-[#0A0A0A]">
        <div className="container-shell">
          <SectionHeader title="Popular categories" centered />
          <div className="grid gap-6 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
            {categoryItems.map((item) => (
              <div key={item.title} className="text-center">
                <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-white p-2 transition hover:ring-2 hover:ring-black dark:bg-[#141414] dark:hover:ring-white">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full rounded-full object-cover"
                  />
                </div>
                <p className="mt-4 text-xs font-medium uppercase tracking-[0.24em] text-[#0A0A0A] dark:text-[#CCCCCC]">
                  {item.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell bg-surface dark:bg-[#0A0A0A]">
        <div className="container-shell">
          <SectionHeader
            title="Best sellers for today"
            actionLabel="View All"
            onAction={() => navigate(ROUTES.products)}
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {(loading ? Array.from({ length: 3 }) : bestSellers).map((product, index) =>
              product ? (
                <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
              ) : (
                <div key={index} className="border border-[#E8E8E8] bg-white p-4 dark:border-[#2A2A2A] dark:bg-[#141414]">
                  <div className="aspect-square animate-pulse bg-[#EBEBEB] dark:bg-[#242424]" />
                </div>
              )
            )}
          </div>
        </div>
      </section>

      <section className="section-shell dark:bg-[#0A0A0A]">
        <div className="container-shell">
          <SectionHeader title="New collections" centered />
          <div className="grid gap-6 lg:grid-cols-3">
            {collectionItems.map((item) => (
              <article
                key={item.title}
                className="group overflow-hidden border border-[#E8E8E8] dark:border-[#2A2A2A]"
              >
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:brightness-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <h3 className="max-w-xs font-serif text-2xl font-semibold">{item.title}</h3>
                    <p className="mt-3 text-sm text-white/80">{item.copy}</p>
                    <button className="mt-4 text-[11px] font-medium uppercase tracking-[0.24em] underline underline-offset-4 text-white">
                      See All
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell bg-surface dark:bg-[#0A0A0A]">
        <div className="container-shell">
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="font-serif text-3xl font-semibold">Seasonal picks</h2>
              <p className="mt-2 max-w-lg text-sm text-[#6B6B6B] dark:text-[#CCCCCC]">
                Winter layers and trending pieces chosen by shoppers who love clean
                silhouettes and elevated basics.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                className="border border-black bg-black p-3 text-white dark:border-white dark:bg-white dark:text-black"
                onClick={() => scrollSeasonal(-1)}
              >
                <ArrowLeft size={18} />
              </button>
              <button
                className="border border-black bg-black p-3 text-white dark:border-white dark:bg-white dark:text-black"
                onClick={() => scrollSeasonal(1)}
              >
                <ArrowRight size={18} />
              </button>
              <Button variant="outline" onClick={() => navigate(ROUTES.products)}>
                View All
              </Button>
            </div>
          </div>
          <div ref={seasonalRef} className="flex gap-6 overflow-x-auto pb-2">
            {(loading ? Array.from({ length: 4 }) : seasonalPicks).map((product, index) =>
              product ? (
                <div key={product.id} className="min-w-[280px] flex-1">
                  <ProductCard product={product} onAddToCart={addToCart} />
                </div>
              ) : (
                <div
                  key={index}
                  className="h-[24rem] min-w-[280px] animate-pulse border border-[#E8E8E8] bg-[#EBEBEB] dark:border-[#2A2A2A] dark:bg-[#141414]"
                />
              )
            )}
          </div>
        </div>
      </section>

      <section className="section-shell dark:bg-[#0A0A0A]">
        <div className="container-shell">
          <SectionHeader title="Our best offer for today" centered />
          <ProductGrid
            products={bestOffers}
            loading={loading}
            onAddToCart={addToCart}
            showRating
          />
        </div>
      </section>

      <section className="section-shell bg-surface dark:bg-[#0A0A0A]">
        <div className="container-shell">
          <SectionHeader title="Why choose us" actionLabel="Know More" />
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {whyChooseUsItems.map((item) => {
              const Icon = iconMap[item.icon];
              return (
                <article key={item.title} className="panel p-6">
                  <div className="inline-flex border border-black p-4 text-black dark:border-white dark:text-white">
                    <Icon size={24} />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-semibold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#6B6B6B] dark:text-[#CCCCCC]">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-shell dark:bg-[#0A0A0A]">
        <div className="container-shell">
          <h2 className="mb-8 w-full text-center font-serif text-3xl font-bold tracking-tight text-[#0A0A0A] dark:text-white">
            What our clients say
          </h2>
          <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-3">
            {testimonials.map((item, index) => (
              <button
                key={item.name}
                className={`flex items-center gap-3 border px-4 py-3 transition ${
                  activeTestimonial === index
                    ? "border-black bg-black text-white dark:border-white dark:bg-white dark:text-black"
                    : "border-line bg-surface text-[#6B6B6B] dark:border-[#2A2A2A] dark:bg-[#141414] dark:text-[#CCCCCC]"
                }`}
                onClick={() => setActiveTestimonial(index)}
              >
                <Avatar name={item.name} size="sm" />
                <span className="text-left text-sm">
                  <strong className="block">{item.name}</strong>
                  <span className="text-xs opacity-80">{item.role}</span>
                </span>
              </button>
            ))}
          </div>
          <div className="mx-auto mt-10 max-w-4xl border border-line bg-surface px-8 py-10 text-center dark:border-[#2A2A2A] dark:bg-[#141414]">
            <p className="font-serif text-2xl italic leading-9 text-[#0A0A0A] dark:text-white">
              "{testimonials[activeTestimonial].quote}"
            </p>
            <div className="mt-6 flex justify-center gap-2">
              {testimonials.map((item, index) => (
                <span
                  key={item.name}
                  className={`h-2.5 w-2.5 ${
                    activeTestimonial === index
                      ? "bg-black dark:bg-white"
                      : "bg-[#CFCFCF] dark:bg-[#3B3B3B]"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
