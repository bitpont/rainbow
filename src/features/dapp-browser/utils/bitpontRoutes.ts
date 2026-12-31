// Fixed destinations only. Never pass the selected account, balances or recipients to a URL.
export const bitpontMarkets = {
  base: {
    name: 'Base',
    asset: 'ETH',
    buy: 'https://www.bitpont.com/swap/base/eth/usdc/',
    sell: 'https://www.bitpont.com/swap/base/usdc/eth/',
    batch: 'https://www.bitpont.com/treasury/base/bulk-payments/',
    requiresSafe: true,
  },
  bnb: {
    name: 'BNB Chain',
    asset: 'BNB',
    buy: 'https://www.bitpont.com/swap/bnb/bnb/usdc/',
    sell: 'https://www.bitpont.com/swap/bnb/usdc/bnb/',
    batch: 'https://www.bitpont.com/treasury/bnb/bulk-payments/',
    requiresSafe: false,
  },
} as const;

export type BitpontNetwork = keyof typeof bitpontMarkets;

export function availableBitpontMarkets(config: {
  base_enabled: boolean;
  base_tx_enabled: boolean;
  base_swaps_enabled: boolean;
  bsc_enabled: boolean;
  bsc_tx_enabled: boolean;
}): BitpontNetwork[] {
  const networks: BitpontNetwork[] = [];
  if (config.base_enabled && config.base_tx_enabled && config.base_swaps_enabled) networks.push('base');
  if (config.bsc_enabled && config.bsc_tx_enabled) networks.push('bnb');
  return networks;
}
