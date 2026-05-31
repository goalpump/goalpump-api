# Goalpump API & SDK

<div align="center">
  <p><strong>Integrate the Vault into your DApps.</strong></p>
  
  [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
  [![NPM Version](https://img.shields.io/npm/v/@goalpump/sdk.svg)](https://npmjs.com/package/@goalpump/sdk)
</div>

---

## 🔌 Overview

The Goalpump API provides read-only access to the Vault's live state, the capsule index, and individual wallet Trophy Cabinets. The official TypeScript SDK (`@goalpump/sdk`) wraps these endpoints for seamless integration into React/Next.js frontends or Node.js backends.

## 📦 Installation

```bash
npm install @goalpump/sdk
```

## 🚀 Quick Start

```typescript
import { GoalpumpClient } from '@goalpump/sdk';

const client = new GoalpumpClient({
  network: 'mainnet'
});

async function run() {
  const vaultStatus = await client.getVaultStatus();
  console.log(`Legendaries remaining: ${vaultStatus.rarities.legendary}`);
}

run();
```

For full API documentation, see [API.md](./API.md).
