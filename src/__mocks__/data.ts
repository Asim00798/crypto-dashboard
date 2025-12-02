// Mock data for development
export const mockCryptoData = [
  {
    id: "bitcoin",
    symbol: "btc",
    name: "Bitcoin",
    image: "https://assets.coingecko.com/coins/images/1/large/bitcoin.png",
    current_price: 45000,
    market_cap: 880000000000,
    market_cap_rank: 1,
    total_volume: 23000000000,
    price_change_percentage_24h: 2.5,
    price_change_24h: 1100,
    circulating_supply: 21000000,
    total_supply: 21000000,
    max_supply: 21000000,
    ath: 69045,
    atl: 67,
    high_24h: 46000,
    low_24h: 44000,
  },
  {
    id: "ethereum",
    symbol: "eth",
    name: "Ethereum",
    image: "https://assets.coingecko.com/coins/images/279/large/ethereum.png",
    current_price: 2500,
    market_cap: 300000000000,
    market_cap_rank: 2,
    total_volume: 12000000000,
    price_change_percentage_24h: 1.8,
    price_change_24h: 45,
    circulating_supply: 120000000,
    total_supply: 120000000,
    max_supply: null,
    ath: 4891,
    atl: 0.5,
    high_24h: 2550,
    low_24h: 2450,
  },
];

export const mockAuthUser = {
  id: "1",
  email: "user@example.com",
  username: "demo_user",
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=demo",
  createdAt: new Date().toISOString(),
};

export const mockAuthToken = "demo_token_12345";
