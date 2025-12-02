import React, { useState, useMemo, Suspense } from "react";
import {
  useGetCryptoListQuery,
  useGetTrendingCryptosQuery,
} from "@/features/crypto/api/cryptoApi";
import { CryptoList } from "@/features/crypto/components/CryptoList";
import { TrendingCard } from "@/features/dashboard/components/TrendingCard";
import { useFavorites } from "@/shared/hooks/useFavorites";
import { LiveIndicator } from "@/shared/components/LiveIndicator";
import "@/features/crypto/styles/crypto-animations.css";

export const DashboardPage: React.FC = () => {
  const [page, setPage] = useState(1);
  const favorites = useFavorites();

  // Query params for crypto list
  const queryParams = useMemo(
    () => ({
      vs_currency: "usd",
      order: "market_cap_desc" as const,
      per_page: 20,
      page,
    }),
    [page]
  );

  const {
    data: cryptos,
    isLoading,
    error,
    isFetching,
  } = useGetCryptoListQuery(queryParams, {
    pollingInterval: 60000, // Refresh every 60 seconds (CoinGecko rate limit)
  });
  const { data: trending } = useGetTrendingCryptosQuery(undefined, {
    pollingInterval: 120000, // Refresh every 2 minutes
  });

  if (isLoading) return (
    <div className="container mt-5 text-center">
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  );

  if (error) return (
    <div className="container mt-5">
      <div className="alert alert-danger">Error loading data</div>
    </div>
  );

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="mb-0">Crypto Dashboard</h1>
        <LiveIndicator
          isRefetching={isFetching && !isLoading}
          lastUpdated={Date.now()}
        />
      </div>

      {/* Favorites */}
      {(() => {
        const watchlistCryptos = cryptos?.filter((c) => favorites.includes(c.id)) || [];
        return watchlistCryptos.length > 0 && (
          <div className="mb-5">
            <h2 className="h4 mb-3">⭐ Your Watchlist</h2>
            <CryptoList cryptos={watchlistCryptos} />
          </div>
        );
      })()}

      {/* Trending */}
      {trending && trending.coins.length > 0 && (
        <div className="mb-5">
          <TrendingCard trendingData={trending} />
        </div>
      )}

      {/* All Cryptos */}
      <div className="mb-4">
        <h2 className="h4 mb-3">💰 All Cryptocurrencies</h2>
        <Suspense fallback={<div className="text-center">Loading crypto list...</div>}>
          <CryptoList cryptos={cryptos || []} />
        </Suspense>
      </div>

      {/* Pagination */}
      <div className="d-flex justify-content-center align-items-center gap-3 mt-4">
        <button
          className="btn btn-primary"
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
          disabled={page === 1}
        >
          ← Previous
        </button>
        <span className="fw-bold">Page {page}</span>
        <button
          className="btn btn-primary"
          onClick={() => setPage((p) => p + 1)}
        >
          Next →
        </button>
      </div>
    </div>
  );
};
