import { createPublicClient, createWalletClient, custom, http, defineChain } from 'viem';

export const somniaTestnet = defineChain({
  id: 50312,
  name: 'Somnia Shannon Testnet',
  nativeCurrency: { name: 'Somnia Test Token', symbol: 'STT', decimals: 18 },
  rpcUrls: {
    default: { http: ['https://dream-rpc.somnia.network/'] },
  },
  blockExplorers: {
    default: { name: 'Shannon Explorer', url: 'https://shannon-explorer.somnia.network/' },
  },
  testnet: true,
});

export const CONTRACTS = {
  ArenaRegistry: '0x0000000000000000000000000000000000000000', // UPDATE AFTER DEPLOY
};

export function getPublicClient() {
  return createPublicClient({
    chain: somniaTestnet,
    transport: http(),
  });
}
