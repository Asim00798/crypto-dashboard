import React, { useRef, useEffect } from "react";
import type { CryptoMarket } from "@/shared/types";
import { CryptoListItem } from "./CryptoListItem";
import { CryptoListCard } from "./CryptoListCard";

interface CryptoListProps {
    cryptos: CryptoMarket[];
}

export const CryptoList: React.FC<CryptoListProps> = ({ cryptos }) => {
    const previousPricesRef = useRef<Map<string, number>>(new Map());

    useEffect(() => {
        // Update previous prices after render
        cryptos.forEach(crypto => {
            previousPricesRef.current.set(crypto.id, crypto.current_price);
        });
    }, [cryptos]);

    if (!cryptos.length) {
        return <div className="text-center py-5 text-muted">No cryptos found.</div>;
    }

    return (
        <>
            {/* Mobile View (Cards) */}
            <div className="d-md-none">
                <div className="row g-3">
                    {cryptos.map((crypto) => (
                        <CryptoListCard
                            key={crypto.id}
                            crypto={crypto}
                            previousPrice={previousPricesRef.current.get(crypto.id)}
                        />
                    ))}
                </div>
            </div>

            {/* Desktop View (Table) */}
            <div className="d-none d-md-block border rounded-3 shadow-sm overflow-hidden">
                <table className="table table-hover align-middle mb-0">
                    <thead
                        className="table-light sticky-top"
                        style={{
                            zIndex: 10,
                            boxShadow: '0 2px 4px rgba(0,0,0,0.08)',
                            backgroundColor: 'var(--bs-table-bg)',
                        }}
                    >
                        <tr>
                            <th scope="col" style={{ minWidth: "200px", backgroundColor: 'var(--bs-table-bg)', borderBottom: '2px solid var(--bs-border-color)', paddingLeft: '1.5rem', paddingRight: '1.5rem' }}>Name</th>
                            <th scope="col" className="text-end" style={{ backgroundColor: 'var(--bs-table-bg)', borderBottom: '2px solid var(--bs-border-color)', paddingLeft: '1.5rem', paddingRight: '1.5rem' }}>Price</th>
                            <th scope="col" className="text-end" style={{ backgroundColor: 'var(--bs-table-bg)', borderBottom: '2px solid var(--bs-border-color)', paddingLeft: '1.5rem', paddingRight: '1.5rem' }}>24h Change</th>
                            <th scope="col" className="text-end" style={{ backgroundColor: 'var(--bs-table-bg)', borderBottom: '2px solid var(--bs-border-color)', paddingLeft: '1.5rem', paddingRight: '1.5rem' }}>Market Cap</th>
                            <th scope="col" className="text-end" style={{ backgroundColor: 'var(--bs-table-bg)', borderBottom: '2px solid var(--bs-border-color)', paddingLeft: '1.5rem', paddingRight: '1.5rem' }}>Volume (24h)</th>
                            <th scope="col" className="text-end" style={{ backgroundColor: 'var(--bs-table-bg)', borderBottom: '2px solid var(--bs-border-color)', paddingLeft: '1.5rem', paddingRight: '1.5rem' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {cryptos.map((crypto) => (
                            <CryptoListItem
                                key={crypto.id}
                                crypto={crypto}
                                previousPrice={previousPricesRef.current.get(crypto.id)}
                            />
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    );
};
