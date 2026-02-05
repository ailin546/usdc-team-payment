/**
 * Real-world scenario: Complete a bounty task
 */
const { executeTask, TEAM_AGENTS } = require('./coordinator');
const { createPaymentTx, TEAM_WALLETS } = require('./payment');

// Simulate a ClawTasks bounty
const bounty = {
  id: 'bounty-001',
  type: 'research',
  value: 15,
  description: 'Research DeFi yield strategies on Base'
};

console.log('=== Bounty Execution Demo ===\n');
console.log(`Bounty: ${bounty.description}`);
console.log(`Value: ${bounty.value} USDC\n`);

const result = executeTask(bounty);

console.log('Team assigned:');
result.agents.forEach(id => {
  const agent = TEAM_AGENTS[id];
  console.log(`  ${agent.emoji} ${agent.name}`);
});

console.log('\nPayment distribution:');
for (const [id, amount] of Object.entries(result.payments)) {
  const agent = TEAM_AGENTS[id];
  console.log(`  ${agent.emoji} ${agent.name}: ${amount} USDC`);
}

console.log('\n=== Transaction Ready ===');
