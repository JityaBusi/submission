// require("@nomicfoundation/hardhat-toolbox");

// /** @type import('hardhat/config').HardhatUserConfig */
// module.exports = {
//   solidity: "0.8.28",
// };

// hardhat.config.js
import "dotenv/config";
import "@nomicfoundation/hardhat-ethers";
import "@nomicfoundation/hardhat-toolbox"; // optional, includes ethers, chai, waffle, etc.

export default {
  solidity: "0.8.20",
  networks: {
    sepolia: {
      url: process.env.SEPOLIA_RPC_URL, // Infura/Alchemy RPC
      accounts: [process.env.PRIVATE_KEY], // wallet private key
      chainId: 11155111, // Sepolia chain ID
      type: "http", // Required discriminator in Hardhat 3
    },
  },
  etherscan: {
    apiKey: process.env.ETHERSCAN_API_KEY,
  },
};