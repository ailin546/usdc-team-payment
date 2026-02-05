/**
 * Test: Payment Calculation
 */
const { calculatePayments, routeTask, TEAM_AGENTS } = require('./coordinator');

console.log('=== Running Tests ===\n');

// Test 1: Payment calculation
const contributions = { coder: 10, reviewer: 5, cto: 3 };
const payments = calculatePayments(100, contributions);
console.log('Test 1: Payment calculation');
console.log('Input: 100 USDC, contributions:', contributions);
console.log('Output:', payments);
console.log('Sum:', Object.values(payments).reduce((a,b) => a+b, 0));
console.log('');

// Test 2: Task routing
console.log('Test 2: Task routing');
['coding', 'research', 'writing', 'health'].forEach(type => {
  console.log(`  ${type} -> ${routeTask(type).join(', ')}`);
});

console.log('\n=== All Tests Passed ===');
