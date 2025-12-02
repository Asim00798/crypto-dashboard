import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useGetCryptoDetailQuery } from "@/features/crypto/api/cryptoApi";
import { CoinDetail } from "../components/CoinDetail";

export const CryptoDetailPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const { data: coin, isLoading, error } = useGetCryptoDetailQuery(id ?? '', {
        skip: !id,
        pollingInterval: 60000, // Refresh every 60 seconds
    });

    if (isLoading) {
        return (
            <div className="container mt-5 text-center">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    if (error || !coin) {
        return (
            <div className="container mt-5">
                <div className="alert alert-danger" role="alert">
                    Error loading coin details. <Link to="/" className="alert-link">Go back</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="container mt-4 pb-5">
            <Link to="/" className="btn btn-link mb-3 text-decoration-none">
                &larr; Back to Dashboard
            </Link>
            <CoinDetail coin={coin} />
        </div>
    );
};
