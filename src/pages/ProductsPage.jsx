import { PackageSearch, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import PageWrapper from "../components/layout/PageWrapper";
import ProductGrid from "../components/products/ProductGrid";
import Button from "../components/ui/Button";
import EmptyState from "../components/ui/EmptyState";
import Input from "../components/ui/Input";
import SectionHeader from "../components/ui/SectionHeader";
import { fashionCategories } from "../constants/mockData";
import { ROUTES } from "../constants/routes";
import { useCart } from "../hooks/useCart";
import { useProducts } from "../hooks/useProducts";

export default function ProductsPage() {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const { items, loading, error, hasMore, loadMore, retry } = useProducts({
    query,
    category,
    pageSize: 12,
  });

  const hasEmptyState = useMemo(
    () => !loading && !error && items.length === 0,
    [error, items.length, loading]
  );

  return (
    <PageWrapper>
      <section className="section-shell">
        <div className="container-shell">
          <SectionHeader
            title="All Products"
            description="Search, filter, and discover."
          />
          <div className="mb-6 grid gap-4 lg:grid-cols-[1fr_auto]">
            <Input
              icon={Search}
              placeholder="Search products by title"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <Button variant="outline" onClick={() => navigate(ROUTES.cart)}>
              Go To Cart
            </Button>
          </div>
          <div className="mb-8 flex flex-wrap gap-3">
            {fashionCategories.map((item) => (
              <button
                key={item.value}
                className={`border px-4 py-2 text-[11px] font-medium uppercase tracking-[0.24em] transition ${
                  category === item.value
                    ? "border-black bg-black text-white dark:border-white dark:bg-white dark:text-black"
                    : "border-line bg-white text-[#6B6B6B] hover:border-black hover:text-black dark:border-[#2A2A2A] dark:bg-[#141414] dark:text-[#CCCCCC] dark:hover:border-white dark:hover:text-white"
                }`}
                onClick={() => setCategory(item.value)}
              >
                {item.label}
              </button>
            ))}
          </div>

          {error ? (
            <EmptyState
              icon={PackageSearch}
              title="Failed to load products."
              description={error}
              actionLabel="Retry"
              onAction={retry}
            />
          ) : hasEmptyState ? (
            <EmptyState
              icon={PackageSearch}
              title={`No products found for "${query}"`}
              description="Try another keyword or clear the category filter to see more items."
              actionLabel="Browse all"
              onAction={() => {
                setQuery("");
                setCategory("all");
              }}
            />
          ) : (
            <>
              <ProductGrid products={items} loading={loading} onAddToCart={addToCart} showRating />
              {!query && category === "all" && hasMore ? (
                <div className="mt-10 text-center">
                  <Button size="lg" onClick={loadMore}>
                    Load More
                  </Button>
                </div>
              ) : null}
            </>
          )}
        </div>
      </section>
    </PageWrapper>
  );
}
