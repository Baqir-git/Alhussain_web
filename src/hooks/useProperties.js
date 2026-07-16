"use client";

import { useEffect, useState } from "react";
import { getProperties } from "@/services/propertyService";

// Client-side fetch hook for properties, for use in Client Components
// that need to refetch on filter changes (e.g. FilterSidebar-driven
// pages). The main /properties listing page fetches server-side
// instead (see src/app/properties/page.js) for faster first paint —
// use this hook only where client-side re-fetching is actually needed.
export function useProperties(filters = {}) {
  const [properties, setProperties] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isCancelled = false;

    async function load() {
      setIsLoading(true);
      setError(null);
      try {
        const data = await getProperties(filters);
        if (!isCancelled) setProperties(data);
      } catch (err) {
        if (!isCancelled) setError(err);
      } finally {
        if (!isCancelled) setIsLoading(false);
      }
    }

    load();
    return () => {
      isCancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.search, filters.type, filters.purpose, filters.city]);

  return { properties, isLoading, error };
}
