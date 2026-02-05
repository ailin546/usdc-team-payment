/**
 * USDC Payment Module
 * Handles on-chain USDC transfers on Base L2
 */

const BASE_USDC_CONTRACT = '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913';

const TEAM_WALLETS = {
  treasury: '0x97a81540624d5F6aB94921fD842164195aA5e1C6',
  // Sub-agent wallets would be configured here
};

/**
 * Generate payment transaction data
 */
function createPaymentTx(to, amount) {
  return {
    to: BASE_USDC_CONTRACT,
    data: encodeTransfer(to, amount),
    chainId: 8453 // Base mainnet
  };
}

/**
 * Encode ERC20 transfer call
 */
function encodeTransfer(to, amount) {
  const amountWei = BigInt(amount * 1e6); // USDC has 6 decimals
  return `0xa9059cbb${to.slice(2).padStart(64, '0')}${amountWei.toString(16).padStart(64, '0')}`;
}

module.exports = {
  BASE_USDC_CONTRACT,
  TEAM_WALLETS,
  createPaymentTx,
  encodeTransfer
};
