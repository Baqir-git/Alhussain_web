"use client";

import { useEffect, useState } from "react";
import { getSocieties } from "@/services/societyService";

export function useSocieties(city) {
  const [societies, setSocieties] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isCancelled = false;

    async function load() {
      try {
        const data = await getSocieties(city);
        if (!isCancelled) setSocieties(data);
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
  }, [city]);

  return { societies, isLoading, error };
}
