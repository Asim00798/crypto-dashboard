import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { CryptoMarket } from "@/shared/types";
import { formatters } from "@/shared/utils";
import { useIsFavorite, useFavoriteActions } from "@/shared/hooks/useFavorites";

interface CryptoListCardProps {
    crypto: CryptoMarket;
    previousPrice?: number;
}

export const CryptoListCard: React.FC<CryptoListCardProps> = ({
    crypto,
    previousPrice,
}) => {
    const isFavorite = useIsFavorite(crypto.id);
    const { toggleFavorite } = useFavoriteActions();
    const [priceAnimation, setPriceAnimation] = useState<'up' | 'down' | null>(null);

    // Animate price changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
    useEffect(() => {
        if (previousPrice && previousPrice !== crypto.current_price) {
            const direction = crypto.current_price > previousPrice ? 'up' : 'down';
            setPriceAnimation(direction);

            const timer = setTimeout(() => setPriceAnimation(null), 1000);
            return () => clearTimeout(timer);
        }
    }, [crypto.current_price, previousPrice]);

    const priceChangeColor = (crypto.price_change_percentage_24h ?? 0) >= 0 ? "text-success" : "text-danger";
    const bgFlashClass = priceAnimation === 'up' ? 'bg-success-subtle' : priceAnimation === 'down' ? 'bg-danger-subtle' : 'bg-body-tertiary';

    return (
        <div className="col-12 col-sm-6 col-lg-4">
            <div className={`card border-0 shadow-sm h-100 transition ${bgFlashClass}`}>
                <div className="card-body p-3">
                    <div className="d-flex justify-content-between align-items-start mb-3">
                        <Link to={`/crypto/${crypto.id}`} className="d-flex align-items-center text-decoration-none text-reset">
                            <img
                                src={crypto.image}
                                alt={crypto.name}
                                className="me-2 rounded-circle"
                                style={{ width: "40px", height: "40px" }}
                                loading="lazy"
                            />
                            <div>
                                <div className="fw-bold">{crypto.name}</div>
                                <div className="text-muted small text-uppercase">{crypto.symbol}</div>
                            </div>
                        </Link>
                        <button
                            className={`btn btn-sm border-0 p-0 ${isFavorite ? "text-warning" : "text-muted"}`}
                            onClick={(e) => {
                                e.preventDefault();
                                toggleFavorite(crypto.id);
                            }}
                            style={{ fontSize: '1.2rem' }}
                            aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
                        >
                            <i className={`bi ${isFavorite ? "bi-star-fill" : "bi-star"}`}></i>
                        </button>
                    </div>

                    <div className="d-flex justify-content-between align-items-end">
                        <div>
                            <div className="text-muted small mb-1">Price</div>
                            <div className="fw-bold fs-5">
                                {formatters.currency(crypto.current_price ?? 0)}
                            </div>
                        </div>
                        <div className="text-end">
                            <div className="text-muted small mb-1">24h Change</div>
                            <span className={`badge bg-opacity-10 ${priceChangeColor.replace('text-', 'bg-')} ${priceChangeColor}`}>
                                {(crypto.price_change_percentage_24h ?? 0) >= 0 ? '▲' : '▼'} {formatters.percent(crypto.price_change_percentage_24h ?? 0)}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
