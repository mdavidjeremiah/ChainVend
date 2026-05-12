import { CryptoToken, supportedTokens } from "@/lib/platform";

const fallbackWallets: Record<CryptoToken, string> = {
  USDC: "0xChainVendUsdcSettlement000000000000000000",
  USDT: "TChainVendUsdtSettlement0000000000000000000",
  ETH: "0xChainVendEthSettlement0000000000000000000",
  BTC: "bc1qchainvendbtcsettlement000000000000000",
};

const demoRates: Record<CryptoToken, number> = {
  USDC: 1,
  USDT: 1,
  ETH: 3450,
  BTC: 67000,
};

export function getWalletAddress(token: CryptoToken) {
  return (
    process.env[`CRYPTO_WALLET_${token}` as keyof NodeJS.ProcessEnv] ??
    fallbackWallets[token]
  );
}

export function convertUsdToToken(usdAmount: number, token: CryptoToken) {
  return Number((usdAmount / demoRates[token]).toFixed(token === "BTC" ? 8 : 6));
}

export function getTokenNetwork(token: CryptoToken) {
  return supportedTokens.find((item) => item.symbol === token)?.network ?? "Unknown";
}

export function createPaymentReference() {
  return `CV-${Date.now().toString(36).toUpperCase()}`;
}
