/**
 * Demo: Multi-Agent Task Execution
 */

const { executeTask, TEAM_AGENTS } = require('./coordinator');

// Example tasks
const tasks = [
  { id: 1, type: 'research', value: 5, description: 'Market research' },
  { id: 2, type: 'coding', value: 10, description: 'Build trading bot' },
  { id: 3, type: 'writing', value: 3, description: 'Write documentation' }
];

console.log('=== Multi-Agent Team Payment Demo ===\n');

tasks.forEach(task => {
  const result = executeTask(task);
  console.log(`Task: ${result.description}`);
  console.log(`Value: ${result.totalValue} USDC`);
  console.log('Payments:');
  
  for (const [agentId, amount] of Object.entries(result.payments)) {
    const agent = TEAM_AGENTS[agentId];
    console.log(`  ${agent.emoji} ${agent.name}: ${amount} USDC`);
  }
  console.log('');
});
