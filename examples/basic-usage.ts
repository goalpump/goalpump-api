import { GoalpumpClient } from '../sdk/typescript/src/index';

async function main() {
  const client = new GoalpumpClient();

  try {
    // 1. Check live vault odds
    console.log("Checking Vault...");
    const vault = await client.getVaultStatus();
    console.log(`Remaining Legendaries: ${vault.rarities.legendary}`);

    // 2. Inspect a whale's cabinet
    const whaleAddress = "7xQ...k9"; 
    console.log(`\nInspecting cabinet for ${whaleAddress}...`);
    // const cabinet = await client.getCabinet(whaleAddress);
    // console.log(`Total capsules: ${cabinet.capsules.length}`);
    
  } catch (err) {
    console.error("API Error:", err);
  }
}

main();
