// Crypto types
export interface CryptoMarket {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  market_cap: number;
  market_cap_rank: number;
  total_volume: number;
  price_change_percentage_24h: number;
  price_change_24h: number;
  circulating_supply: number;
  total_supply: number;
  max_supply: number | null;
  ath: number;
  atl: number;
  high_24h: number;
  low_24h: number;
  thumb?: string;
}

export interface CryptoDetail {
  id: string;
  symbol: string;
  name: string;
  image: {
    thumb: string;
    small: string;
    large: string;
  };
  description: {
    en: string;
  };
  market_cap_rank: number;
  market_data: {
    current_price: { usd: number };
    market_cap: { usd: number };
    total_volume: { usd: number };
    price_change_percentage_24h: number;
    price_change_percentage_7d: number;
    price_change_percentage_30d: number;
    price_change_percentage_1y: number;
  };
  homepage: string[];
  blockchain_site: string[];
}

export interface CryptoDashboardState {
  favorites: string[];
  priceAlerts: PriceAlert[];
  isLoading: boolean;
  error: string | null;
}

export interface PriceAlert {
  id: string;
  cryptoId: string;
  targetPrice: number;
  alertType: "above" | "below";
  isTriggered: boolean;
}

export interface CryptoListParams {
  vs_currency?: string;
  order?: "market_cap_desc" | "market_cap_asc" | "volume_desc" | "volume_asc";
  per_page?: number;
  page?: number;
  sparkline?: boolean;
}
