import React from "react";
import type { CryptoDetail } from "@/shared/types";
import { formatters } from "@/shared/utils";
import { useFavoriteActions, useIsFavorite } from "@/shared/hooks/useFavorites";

interface CoinDetailProps {
    coin: CryptoDetail;
}

export const CoinDetail: React.FC<CoinDetailProps> = ({ coin }) => {
    const { toggleFavorite } = useFavoriteActions();
    const isFavorite = useIsFavorite(coin.id);

    const priceChangeColor =
        (coin.market_data?.price_change_percentage_24h ?? 0) >= 0
            ? "text-success"
            : "text-danger";

    return (
        <div className="card shadow-sm border-0">
            <div className="card-body p-4">
                {/* Header */}
                <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-5">
                    <div className="d-flex align-items-center">
                        <img
                            src={coin.image?.large || coin.image?.small || ''}
                            alt={coin.name}
                            className="me-3 rounded-circle"
                            style={{ width: "64px", height: "64px" }}
                        />
                        <div>
                            <h1 className="h3 mb-1 fw-bold">
                                {coin.name} <span className="text-muted fw-normal">({coin.symbol?.toUpperCase()})</span>
                            </h1>
                            {coin.market_cap_rank && (
                                <span className="badge bg-secondary">Rank #{coin.market_cap_rank}</span>
                            )}
                        </div>
                    </div>
                    <button
                        className={`btn ${isFavorite ? "btn-warning" : "btn-outline-primary"} d-flex align-items-center gap-2 px-4 py-2 rounded-pill`}
                        onClick={() => toggleFavorite(coin.id)}
                    >
                        <i className={`bi ${isFavorite ? "bi-star-fill" : "bi-star"}`}></i>
                        {isFavorite ? "Watchlisted" : "Add to Watchlist"}
                    </button>
                </div>

                {/* Stats Grid */}
                <div className="row g-4 mb-5">
                    <div className="col-sm-6 col-lg-3">
                        <div className="p-4 border rounded-4 bg-body-tertiary h-100">
                            <div className="text-muted small mb-2 text-uppercase fw-semibold tracking-wide">Current Price</div>
                            <div className="h3 mb-0 fw-bold">
                                {formatters.currency(coin.market_data?.current_price?.usd ?? 0)}
                            </div>
                        </div>
                    </div>
                    <div className="col-sm-6 col-lg-3">
                        <div className="p-4 border rounded-4 bg-body-tertiary h-100">
                            <div className="text-muted small mb-2 text-uppercase fw-semibold tracking-wide">Market Cap</div>
                            <div className="h3 mb-0 fw-bold">
                                {formatters.compactNumber(coin.market_data?.market_cap?.usd ?? 0)}
                            </div>
                        </div>
                    </div>
                    <div className="col-sm-6 col-lg-3">
                        <div className="p-4 border rounded-4 bg-body-tertiary h-100">
                            <div className="text-muted small mb-2 text-uppercase fw-semibold tracking-wide">24h Change</div>
                            <div className={`h3 mb-0 fw-bold ${priceChangeColor}`}>
                                {formatters.percent(coin.market_data?.price_change_percentage_24h ?? 0)}
                            </div>
                        </div>
                    </div>
                    <div className="col-sm-6 col-lg-3">
                        <div className="p-4 border rounded-4 bg-body-tertiary h-100">
                            <div className="text-muted small mb-2 text-uppercase fw-semibold tracking-wide">Total Volume</div>
                            <div className="h3 mb-0 fw-bold">
                                {formatters.compactNumber(coin.market_data?.total_volume?.usd ?? 0)}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Description */}
                {coin.description?.en && (
                    <div className="mb-4">
                        <h3 className="h5 fw-bold mb-3">About {coin.name}</h3>
                        <div
                            className="text-muted lh-lg"
                            dangerouslySetInnerHTML={{ __html: coin.description.en }}
                            style={{ maxHeight: '300px', overflowY: 'auto' }}
                        ></div>
                    </div>
                )}

                {/* Links */}
                {(coin.homepage?.length > 0 || coin.blockchain_site?.length > 0) && (
                    <div className="d-flex flex-wrap gap-2 mt-4 pt-4 border-top">
                        {coin.homepage?.[0] && (
                            <a href={coin.homepage[0]} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-secondary rounded-pill">
                                <i className="bi bi-globe me-1"></i> Website
                            </a>
                        )}
                        {coin.blockchain_site?.[0] && (
                            <a href={coin.blockchain_site[0]} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-secondary rounded-pill">
                                <i className="bi bi-link-45deg me-1"></i> Explorer
                            </a>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};
