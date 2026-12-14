// Plain constants with no wagmi import, so server code (ethers providers, page data reads) can use them without
// wagmi's "use client" modules being pulled into the page's client bundle

// Two Alchemy keys. NEXT_PUBLIC_ALCHEMY_ID is inlined into the browser bundle, so it is restricted to the site's
// domains in the Alchemy dashboard. That restriction rejects requests without a matching Origin header, so server
// code (crons, API routes, server components, SSR) uses ALCHEMY_API_KEY, which never ships to the browser: Next.js
// only inlines NEXT_PUBLIC_ variables into client bundles, and the server branch is dropped from them.
export const alchemyKey =
  typeof window === "undefined"
    ? process.env.ALCHEMY_API_KEY
    : process.env.NEXT_PUBLIC_ALCHEMY_ID;

export const mainnetRpcUrl = `https://eth-mainnet.g.alchemy.com/v2/${alchemyKey}`;
export const baseRpcUrl = `https://base-mainnet.g.alchemy.com/v2/${alchemyKey}`;
export const baseTestnetRpcUrl = `https://base-sepolia.g.alchemy.com/v2/${alchemyKey}`;
export const baseNFTUrl = `https://base-mainnet.g.alchemy.com/nft/v3/${alchemyKey}`;

export const BASE_CHAIN_ID = 8453;
