# Goalpump API Reference

**Base URL**: `https://api.goalpump.com/v1`

---

## `GET /vault/status`
Returns the current aggregate state of the Goalpump Vault, including the remaining counts for all rarity tiers.

**Response (200 OK):**
```json
{
  "total_capsules_in_vault": 8432,
  "rarities": {
    "common": 4200,
    "uncommon": 2500,
    "rare": 1200,
    "epic": 400,
    "mythic": 100,
    "legendary": 32
  },
  "last_updated": "2026-06-01T12:00:00Z"
}
```

---

## `GET /wallet/{address}/cabinet`
Returns all capsules currently entitled to and held by a specific wallet address.

**Path Parameters:**
- `address` (string): The base58 Solana wallet address.

**Response (200 OK):**
```json
{
  "wallet": "7xQ...k9",
  "entitlement_balance": 3,
  "capsules": [
    {
      "asset_id": "cNFT_hash_1",
      "tier": "Epic",
      "player": "K. Mbappe",
      "nation": "France",
      "image_uri": "ipfs://..."
    }
  ]
}
```

---

## `GET /leaderboard/nations`
Returns the global leaderboard ranking nations by the total number of capsules held by the community.

**Response (200 OK):**
```json
{
  "leaderboard": [
    {
      "rank": 1,
      "nation": "Argentina",
      "capsules_held": 450
    },
    {
      "rank": 2,
      "nation": "USA",
      "capsules_held": 380
    }
  ]
}
```
