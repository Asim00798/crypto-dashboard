import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { CryptoMarket, CryptoDetail, CryptoListParams } from "@/shared/types";
import { API_ENDPOINTS, CACHE_TIMES } from "@/shared/constants";

export const cryptoApi = createApi({
    reducerPath: "cryptoApi",
    baseQuery: fetchBaseQuery({
        baseUrl: API_ENDPOINTS.BASE_URL,
    }),
    tagTypes: ["Crypto"],
    endpoints: (builder) => ({
        getCryptoList: builder.query<CryptoMarket[], CryptoListParams>({
            query: (params) => {
                const queryString = new URLSearchParams({
                    vs_currency: params.vs_currency ?? "usd",
                    order: params.order ?? "market_cap_desc",
                    per_page: String(params.per_page ?? 50),
                    page: String(params.page ?? 1),
                    sparkline: String(params.sparkline !== false),
                }).toString();

                return `/coins/markets?${queryString}`;
            },
            keepUnusedDataFor: CACHE_TIMES.CRYPTO_LIST / 1000,
            providesTags: ["Crypto"],
        }),

        getCryptoDetail: builder.query<CryptoDetail, string>({
            query: (id) => `/coins/${id}?localization=false&market_data=true`,
            keepUnusedDataFor: CACHE_TIMES.CRYPTO_DETAIL / 1000,
            providesTags: ["Crypto"],
        }),

        searchCrypto: builder.query<
            {
                coins: Array<{
                    id: string;
                    name: string;
                    symbol: string;
                    thumb: string;
                }>;
            },
            string
        >({
            query: (query) => `/search?query=${query}`,
        }),

        getTrendingCryptos: builder.query<
            { coins: Array<{ item: CryptoMarket }> },
            void
        >({
            query: () => "/search/trending",
            keepUnusedDataFor: CACHE_TIMES.CRYPTO_LIST / 1000,
            providesTags: ["Crypto"],
        }),

        getMarketChart: builder.query<
            {
                prices: [number, number][];
                market_caps: [number, number][];
                volumes: [number, number][];
            },
            { id: string; days: number }
        >({
            query: ({ id, days }) =>
                `/coins/${id}/market_chart?vs_currency=usd&days=${days}&interval=daily`,
        }),
    }),
});

export const {
    useGetCryptoListQuery,
    useGetCryptoDetailQuery,
    useSearchCryptoQuery,
    useGetTrendingCryptosQuery,
    useGetMarketChartQuery,
    useLazyGetCryptoListQuery,
} = cryptoApi;
