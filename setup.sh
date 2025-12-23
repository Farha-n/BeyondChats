#!/bin/bash

echo "🚀 BeyondChats Article System - Setup Script"
echo "=============================================="

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check PHP
echo -e "${BLUE}Checking PHP...${NC}"
if ! command -v php &> /dev/null; then
    echo -e "${YELLOW}PHP not found. Please install PHP 8.1+${NC}"
    exit 1
fi
echo -e "${GREEN}✓ PHP found: $(php -v | head -n 1)${NC}"

# Check Node.js
echo -e "${BLUE}Checking Node.js...${NC}"
if ! command -v node &> /dev/null; then
    echo -e "${YELLOW}Node.js not found. Please install Node.js 16+${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Node.js found: $(node --version)${NC}"

# Backend Setup
echo -e "\n${BLUE}Setting up Backend...${NC}"
cd backend
php seed.php
cd ..
echo -e "${GREEN}✓ Backend ready${NC}"

# Frontend Setup
echo -e "\n${BLUE}Setting up Frontend...${NC}"
cd frontend
npm install --legacy-peer-deps
cd ..
echo -e "${GREEN}✓ Frontend dependencies installed${NC}"

# LLM Service Setup
echo -e "\n${BLUE}Setting up LLM Service...${NC}"
cd llm-service
npm install
if [ ! -f .env ]; then
    cp .env.example .env
    echo -e "${YELLOW}Created .env file - configure your API keys${NC}"
fi
cd ..
echo -e "${GREEN}✓ LLM Service ready${NC}"

echo -e "\n${GREEN}Setup complete!${NC}"
echo -e "\n${BLUE}Next steps:${NC}"
echo "1. Start Backend:    cd backend && php -S localhost:8000"
echo "2. Start Frontend:   cd frontend && npm run dev"
echo "3. Run Enhancement:  cd llm-service && node index.js"
echo -e "\n${BLUE}Frontend will be at: http://localhost:5173${NC}"
echo -e "${BLUE}API will be at:      http://localhost:8000/api${NC}"
