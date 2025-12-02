import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { CryptoMarket } from "@/shared/types";
import { formatters } from "@/shared/utils";
import { useIsFavorite, useFavoriteActions } from "@/shared/hooks/useFavorites";

interface CryptoListItemProps {
    crypto: CryptoMarket;
    previousPrice?: number;
}

export const CryptoListItem: React.FC<CryptoListItemProps> = ({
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
    const bgFlashClass = priceAnimation === 'up' ? 'table-success' : priceAnimation === 'down' ? 'table-danger' : '';

    return (
        <tr className={`align-middle transition ${bgFlashClass}`}>
            <td className="px-4">
                <div className="d-flex align-items-center">
                    <button
                        className={`btn btn-sm border-0 me-2 p-0 ${isFavorite ? "text-warning" : "text-muted"}`}
                        onClick={(e) => {
                            e.preventDefault();
                            toggleFavorite(crypto.id);
                        }}
                        style={{ fontSize: '1.2rem' }}
                        aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
                    >
                        <i className={`bi ${isFavorite ? "bi-star-fill" : "bi-star"}`}></i>
                    </button>
                    <Link to={`/crypto/${crypto.id}`} className="d-flex align-items-center text-decoration-none text-reset">
                        <img
                            src={crypto.image}
                            alt={crypto.name}
                            className="me-3 rounded-circle"
                            style={{ width: "32px", height: "32px" }}
                            loading="lazy"
                        />
                        <div>
                            <div className="fw-bold">{crypto.name}</div>
                            <div className="text-muted small text-uppercase">{crypto.symbol}</div>
                        </div>
                    </Link>
                </div>
            </td>
            <td className="fw-semibold text-end px-4">
                {formatters.currency(crypto.current_price ?? 0)}
            </td>
            <td className="text-end px-4">
                <span className={`badge bg-opacity-10 ${priceChangeColor.replace('text-', 'bg-')} ${priceChangeColor}`}>
                    {(crypto.price_change_percentage_24h ?? 0) >= 0 ? '▲' : '▼'} {formatters.percent(crypto.price_change_percentage_24h ?? 0)}
                </span>
            </td>
            <td className="text-muted text-end d-none d-md-table-cell px-4">
                {formatters.compactNumber(crypto.market_cap ?? 0)}
            </td>
            <td className="text-muted text-end d-none d-lg-table-cell px-4">
                {formatters.compactNumber(crypto.total_volume ?? 0)}
            </td>
            <td className="text-end px-4">
                <Link to={`/crypto/${crypto.id}`} className="btn btn-sm btn-outline-primary rounded-pill px-3">
                    Details
                </Link>
            </td>
        </tr>
    );
};
