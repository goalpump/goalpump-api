/**
 * @goalpump/sdk - Official TypeScript SDK for Goalpump
 */

export interface GoalpumpClientOptions {
  network?: 'mainnet' | 'devnet';
  apiKey?: string;
}

export interface VaultStatus {
  total_capsules_in_vault: number;
  rarities: {
    common: number;
    uncommon: number;
    rare: number;
    epic: number;
    mythic: number;
    legendary: number;
  };
  last_updated: string;
}

export interface Cabinet {
  wallet: string;
  entitlement_balance: number;
  capsules: Array<{
    asset_id: string;
    tier: string;
    player: string;
    nation: string;
    image_uri: string;
  }>;
}

export class GoalpumpClient {
  private baseUrl: string;

  constructor(options: GoalpumpClientOptions = {}) {
    const network = options.network || 'mainnet';
    this.baseUrl = network === 'mainnet' 
      ? 'https://api.goalpump.com/v1' 
      : 'https://devnet-api.goalpump.com/v1';
  }

  async getVaultStatus(): Promise<VaultStatus> {
    const res = await fetch(`${this.baseUrl}/vault/status`);
    if (!res.ok) throw new Error('Failed to fetch vault status');
    return res.json();
  }

  async getCabinet(walletAddress: string): Promise<Cabinet> {
    const res = await fetch(`${this.baseUrl}/wallet/${walletAddress}/cabinet`);
    if (!res.ok) throw new Error('Failed to fetch cabinet');
    return res.json();
  }
}
