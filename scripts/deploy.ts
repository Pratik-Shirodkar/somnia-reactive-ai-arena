import { ethers } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying with account:", deployer.address);
  console.log("Balance:", ethers.formatEther(await ethers.provider.getBalance(deployer.address)), "STT");

  // Threshold for whale detection (e.g., 1000 tokens)
  const threshold = ethers.parseEther("1000");

  // Deploy ArenaRegistry
  console.log("\n📦 Deploying ArenaRegistry...");
  const RegistryFactory = await ethers.getContractFactory("ArenaRegistry");
  const registry = await RegistryFactory.deploy();
  await registry.waitForDeployment();
  const registryAddr = await registry.getAddress();
  console.log("✅ ArenaRegistry deployed at:", registryAddr);

  // Deploy WhaleDetector
  console.log("\n📦 Deploying WhaleDetector...");
  const DetectorFactory = await ethers.getContractFactory("WhaleDetector");
  const detector = await DetectorFactory.deploy(registryAddr, threshold);
  await detector.waitForDeployment();
  const detectorAddr = await detector.getAddress();
  console.log("✅ WhaleDetector deployed at:", detectorAddr);

  // Set detector in registry
  console.log("\n🔗 Setting detector in ArenaRegistry...");
  const setTx = await registry.setDetector(detectorAddr);
  await setTx.wait();
  console.log("✅ Detector set");

  // Fund detector with STT for subscriptions (at least 32 STT)
  console.log("\n💰 Funding detector with STT for subscriptions...");
  const fundTx = await deployer.sendTransaction({
    to: detectorAddr,
    value: ethers.parseEther("35"),
  });
  await fundTx.wait();
  console.log("✅ Detector funded with 35 STT");

  // Subscribe to Transfers
  console.log("\n📡 Creating Reactivity subscription for Transfers...");
  try {
    const subTx = await detector.subscribeToTransfers();
    await subTx.wait();
    console.log("✅ Subscribed to Transfer events");
  } catch (e: any) {
    console.log("⚠️ Subscription creation failed:", e.message);
  }

  console.log("\n════════════════════════════════════════");
  console.log("  DEPLOYMENT COMPLETE");
  console.log("════════════════════════════════════════");
  console.log(`  ArenaRegistry:  ${registryAddr}`);
  console.log(`  WhaleDetector:  ${detectorAddr}`);
  console.log(`  Network:        Somnia Testnet (Chain ID 50312)`);
  console.log("════════════════════════════════════════");

  // Save addresses
  const fs = require("fs");
  const addresses = {
    ArenaRegistry: registryAddr,
    WhaleDetector: detectorAddr,
    chainId: 50312,
  };
  fs.writeFileSync("deployed-addresses.json", JSON.stringify(addresses, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
