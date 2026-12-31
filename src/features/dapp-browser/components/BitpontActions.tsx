import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Stack, Text } from '@/design-system';
import { useRemoteConfig } from '@/features/config/stores/remoteConfig';
import * as i18n from '@/languages';

import { availableBitpontMarkets, bitpontMarkets, type BitpontNetwork } from '../utils/bitpontRoutes';

export function BitpontActions({ goToUrl }: { goToUrl: (url: string) => void }) {
  const [selected, setSelected] = useState<BitpontNetwork>();
  const networks = availableBitpontMarkets(useRemoteConfig());
  if (!networks.length) return null;

  const copy = i18n.l.dapp_browser.homepage.bitpont;
  const market = selected && networks.includes(selected) ? bitpontMarkets[selected] : undefined;

  return (
    <Stack space="10px">
      <Text color="label" size="20pt" weight="heavy">
        {i18n.t(copy.title)}
      </Text>
      <Text color="labelSecondary" size="13pt" weight="bold">
        {i18n.t(copy.review)}
      </Text>
      <View style={styles.networks}>
        {networks.map(network => (
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ expanded: network === selected }}
            key={network}
            onPress={() => setSelected(network === selected ? undefined : network)}
            style={[styles.button, styles.network]}
          >
            <Text align="center" color={network === selected ? 'blue' : 'label'} size="15pt" weight="heavy">
              {bitpontMarkets[network].name}
            </Text>
          </Pressable>
        ))}
      </View>
      {market && (
        <Stack space="10px">
          {[
            { url: market.buy, label: `${i18n.t(copy.swap)} ${market.asset} → USDC` },
            { url: market.sell, label: `${i18n.t(copy.swap)} USDC → ${market.asset}` },
            { url: market.batch, label: i18n.t(market.requiresSafe ? copy.safe : copy.wallet) },
          ].map(({ url, label }) => (
            <Pressable
              accessibilityRole="link"
              accessibilityLabel={`${market.name} · ${label} · www.bitpont.com`}
              key={url}
              onPress={() => goToUrl(url)}
              style={styles.button}
            >
              <Text align="center" color="blue" size="15pt" weight="bold">
                {label}
              </Text>
            </Pressable>
          ))}
        </Stack>
      )}
    </Stack>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: 'rgba(125, 135, 150, 0.12)',
    borderRadius: 16,
    justifyContent: 'center',
    minHeight: 46,
    padding: 12,
  },
  network: { flex: 1 },
  networks: { flexDirection: 'row', gap: 12 },
});
