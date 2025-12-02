import React from "react";
import { Link } from "react-router-dom";


import type { CryptoMarket } from "@/shared/types";

interface TrendingCardProps {
    trendingData: {
        coins: Array<{ item: CryptoMarket }>;
    };
}

export const TrendingCard: React.FC<TrendingCardProps> = ({ trendingData }) => {
    return (
        <div className="card shadow-sm border-0">
            <div className="card-header bg-transparent border-0 pt-4 px-4">
                <h2 className="h5 card-title mb-0 d-flex align-items-center gap-2">
                    <span className="text-danger">🔥</span>
                    Trending Coins
                </h2>
            </div>
            <div className="card-body p-4">
                <div className="row g-3">
                    {trendingData.coins.slice(0, 6).map((trending, index) => (
                        <div key={trending.item.id} className="col-md-6 col-lg-4">
                            <Link
                                to={`/crypto/${trending.item.id}`}
                                className="text-decoration-none"
                            >
                                <div className="d-flex align-items-center p-3 border rounded-3 bg-body-tertiary hover-shadow transition h-100">
                                    <div className="badge bg-primary bg-opacity-10 text-primary rounded-circle me-3 d-flex align-items-center justify-content-center" style={{ width: "32px", height: "32px" }}>
                                        {index + 1}
                                    </div>
                                    <img
                                        src={trending.item.thumb || trending.item.image}
                                        alt={trending.item.name}
                                        className="me-3 rounded-circle"
                                        style={{ width: "24px", height: "24px" }}
                                    />
                                    <div className="flex-grow-1 min-w-0">
                                        <div className="fw-bold text-body text-truncate">{trending.item.name}</div>
                                        <div className="text-muted small text-uppercase">{trending.item.symbol}</div>
                                    </div>
                                    {trending.item.market_cap_rank && (
                                        <span className="badge bg-secondary bg-opacity-10 text-secondary ms-2">
                                            #{trending.item.market_cap_rank}
                                        </span>
                                    )}
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
