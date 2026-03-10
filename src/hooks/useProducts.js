import { useEffect, useState } from "react";
import {
  fetchProducts,
  fetchProductsByCategory,
  searchProducts,
} from "../services/api";
import { useDebounce } from "./useDebounce";

export function useProducts({ query = "", category = "all", pageSize = 12 } = {}) {
  const debouncedQuery = useDebounce(query, 300);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [requestId, setRequestId] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError("");

      try {
        let nextItems = [];

        if (debouncedQuery.trim()) {
          nextItems = await searchProducts(debouncedQuery);
          setHasMore(false);
        } else if (category !== "all") {
          nextItems = await fetchProductsByCategory(category);
          setHasMore(false);
        } else {
          nextItems = await fetchProducts(pageSize * page, 0);
          setHasMore(nextItems.length >= pageSize * page);
        }

        if (!cancelled) {
          setItems(nextItems);
        }
      } catch (loadError) {
        if (!cancelled) {
          setError(loadError.message || "Failed to load products.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      cancelled = true;
    };
  }, [category, debouncedQuery, page, pageSize, requestId]);

  useEffect(() => {
    setPage(1);
  }, [category, debouncedQuery]);

  return {
    items,
    loading,
    error,
    hasMore,
    loadMore: () => setPage((current) => current + 1),
    retry: () => setRequestId((current) => current + 1),
  };
}
