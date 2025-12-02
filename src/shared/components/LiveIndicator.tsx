import React from "react";

interface LiveIndicatorProps {
    isRefetching?: boolean;
    lastUpdated?: number;
}

export const LiveIndicator: React.FC<LiveIndicatorProps> = ({
    isRefetching = false,
    lastUpdated
}) => {
    const formatTime = (timestamp: number) => {
        const date = new Date(timestamp);
        return date.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
    };

    return (
        <div className="d-flex align-items-center gap-2 text-muted small">
            {isRefetching ? (
                <>
                    <div className="spinner-border spinner-border-sm text-success" role="status">
                        <span className="visually-hidden">Updating...</span>
                    </div>
                    <span className="text-success">Updating live data...</span>
                </>
            ) : (
                <>
                    <span className="badge bg-success">
                        <i className="bi bi-circle-fill" style={{ fontSize: '0.5rem' }}></i> Live
                    </span>
                    {lastUpdated && (
                        <span>Last updated: {formatTime(lastUpdated)}</span>
                    )}
                </>
            )}
        </div>
    );
};
