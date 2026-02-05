/**
 * Multi-Agent Team Payment Coordinator
 * Agentic Commerce Demo for USDC Hackathon
 */

const TEAM_AGENTS = {
  cto: { name: 'CTO', emoji: '🤖', baseRate: 0.15 },
  health: { name: 'Health Guardian', emoji: '🏥', baseRate: 0.12 },
  schedule: { name: 'Schedule Manager', emoji: '📅', baseRate: 0.10 },
  finance: { name: 'Finance Manager', emoji: '💰', baseRate: 0.12 },
  intel: { name: 'Intel Officer', emoji: '🔍', baseRate: 0.10 },
  analyst: { name: 'Analyst', emoji: '📊', baseRate: 0.10 },
  writer: { name: 'Writer', emoji: '✍️', baseRate: 0.10 },
  coder: { name: 'Coder', emoji: '💻', baseRate: 0.12 },
  reviewer: { name: 'Reviewer', emoji: '🔄', baseRate: 0.05 },
  watchdog: { name: 'Watchdog', emoji: '🛡️', baseRate: 0.04 }
};

/**
 * Calculate payment distribution for a completed task
 * @param {number} totalUSDC - Total USDC for the task
 * @param {Object} contributions - { agentId: effortScore }
 * @returns {Object} - { agentId: usdcAmount }
 */
function calculatePayments(totalUSDC, contributions) {
  const totalEffort = Object.values(contributions)
    .reduce((sum, effort) => sum + effort, 0);
  
  const payments = {};
  for (const [agentId, effort] of Object.entries(contributions)) {
    const ratio = effort / totalEffort;
    payments[agentId] = Math.floor(totalUSDC * ratio * 100) / 100;
  }
  
  return payments;
}

/**
 * Route task to appropriate agent(s)
 * @param {string} taskType - Type of task
 * @returns {string[]} - Array of agent IDs
 */
function routeTask(taskType) {
  const routing = {
    'health': ['health'],
    'schedule': ['schedule'],
    'payment': ['finance'],
    'research': ['intel', 'analyst'],
    'writing': ['writer', 'reviewer'],
    'coding': ['coder', 'reviewer'],
    'analysis': ['analyst'],
    'security': ['watchdog']
  };
  
  return routing[taskType] || ['cto'];
}

/**
 * Execute task and generate payment report
 */
function executeTask(task) {
  const { id, type, value, description } = task;
  const assignedAgents = routeTask(type);
  
  // Simulate effort scores
  const contributions = {};
  assignedAgents.forEach((agentId, i) => {
    contributions[agentId] = 10 - i * 2;
  });
  // CTO always gets coordination credit
  contributions['cto'] = 3;
  
  const payments = calculatePayments(value, contributions);
  
  return {
    taskId: id,
    description,
    totalValue: value,
    agents: assignedAgents,
    payments
  };
}

module.exports = {
  TEAM_AGENTS,
  calculatePayments,
  routeTask,
  executeTask
};
