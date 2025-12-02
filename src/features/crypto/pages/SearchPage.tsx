import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useSearchCryptoQuery } from "@/features/crypto/api/cryptoApi";
import { useDebounce } from "@/shared/hooks";

export const SearchPage: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [debouncedTerm, setDebouncedTerm] = useState("");

    const handleSearch = useDebounce((term: unknown) => {
        if (typeof term === 'string') {
            setDebouncedTerm(term);
        }
    }, 500);

    const { data, isLoading, error } = useSearchCryptoQuery(debouncedTerm, {
        skip: !debouncedTerm || debouncedTerm.length < 2,
    });

    const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(e.target.value);
        handleSearch(e.target.value);
    };

    return (
        <div className="container mt-4">
            <h1 className="mb-4">Search Cryptocurrency</h1>

            <div className="mb-4">
                <input
                    type="text"
                    className="form-control form-control-lg"
                    placeholder="Search for a coin (e.g. bitcoin)..."
                    value={searchTerm}
                    onChange={onInputChange}
                    autoFocus
                />
            </div>

            {isLoading && (
                <div className="text-center">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            )}

            {error && (
                <div className="alert alert-danger">Error searching for coins.</div>
            )}

            {data && data.coins.length > 0 && (
                <div className="list-group">
                    {data.coins.map((coin) => (
                        <Link
                            key={coin.id}
                            to={`/crypto/${coin.id}`}
                            className="list-group-item list-group-item-action d-flex align-items-center"
                        >
                            <img
                                src={coin.thumb}
                                alt={coin.name}
                                className="me-3"
                                style={{ width: "24px", height: "24px" }}
                            />
                            <div>
                                <div className="fw-bold">{coin.name}</div>
                                <div className="text-muted small">{coin.symbol}</div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}

            {debouncedTerm && data && data.coins.length === 0 && (
                <div className="text-center text-muted">No results found.</div>
            )}
        </div>
    );
};
