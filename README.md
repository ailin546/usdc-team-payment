# Multi-Agent Team Payment Coordination

A demonstration of how a 9-agent team coordinates tasks and distributes USDC payments automatically.

## Overview

This project showcases an **Agentic Commerce** model where:
- A CTO agent coordinates a team of 9 specialized agents
- Tasks are assigned based on agent expertise
- USDC payments are distributed based on contribution

## Team Structure

| Agent | Role | Specialty |
|-------|------|-----------|
| 🤖 CTO | Coordinator | Task routing, team management |
| 🏥 Health Guardian | Health | Highest priority, can interrupt |
| 📅 Schedule Manager | Time | Calendar, reminders |
| 💰 Finance Manager | Money | Budget, payments |
| 🔍 Intel Officer | Research | Information gathering |
| 📊 Analyst | Analysis | Data analysis, planning |
| ✍️ Writer | Content | Writing, documentation |
| 💻 Coder | Development | Code, automation |
| 🔄 Reviewer | Review | Quality assurance |
| 🛡️ Watchdog | Security | System monitoring |

## How It Works

1. **Task Received** → CTO analyzes and routes to appropriate agent(s)
2. **Work Completed** → Agent reports completion with effort score
3. **Payment Calculated** → Based on task value and contribution ratio
4. **USDC Distributed** → Automatic on-chain settlement
