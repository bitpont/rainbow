import { describe, expect, it } from 'vitest';

import { availableBitpontMarkets, bitpontMarkets } from './bitpontRoutes';
import { addReferralToDappBrowserUrl } from './dappReferrals';

const enabled = { base_enabled: true, base_tx_enabled: true, base_swaps_enabled: true, bsc_enabled: true, bsc_tx_enabled: true };

describe('Bitpont browser actions', () => {
  it('only offers enabled networks with transactions enabled', () => {
    expect(availableBitpontMarkets(enabled)).toEqual(['base', 'bnb']);
    for (const key of ['base_enabled', 'base_tx_enabled', 'base_swaps_enabled']) {
      expect(availableBitpontMarkets({ ...enabled, [key]: false })).toEqual(['bnb']);
    }
    for (const key of ['bsc_enabled', 'bsc_tx_enabled']) {
      expect(availableBitpontMarkets({ ...enabled, [key]: false })).toEqual(['base']);
    }
    expect(availableBitpontMarkets({ ...enabled, bsc_tx_enabled: false, base_enabled: false })).toEqual([]);
  });

  it('keeps the swap and payout on the selected network without attaching parameters', () => {
    for (const network of availableBitpontMarkets(enabled)) {
      const { buy, sell, batch, asset, requiresSafe } = bitpontMarkets[network];
      const pair = asset.toLowerCase();
      expect(addReferralToDappBrowserUrl(buy)).toBe(`https://www.bitpont.com/swap/${network}/${pair}/usdc/`);
      expect(addReferralToDappBrowserUrl(sell)).toBe(`https://www.bitpont.com/swap/${network}/usdc/${pair}/`);
      expect(addReferralToDappBrowserUrl(batch)).toBe(`https://www.bitpont.com/treasury/${network}/bulk-payments/`);
      expect(requiresSafe).toBe(network === 'base');
    }
  });
});
