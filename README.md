# Decentralized Voting System (vote-IT)

This project is a decentralized voting system built with Django, React, and Ethereum (Hardhat).

## Prerequisites
- Node.js & npm
- Python 3.12+
- PostgreSQL
- MetaMask Extension (in your browser)

## 1. Backend Setup (Django)
```bash
cd backend
# Create and activate venv
python -m venv venv
source venv/bin/bin/activate # Linux/Mac
# Install dependencies
pip install -r requirements.txt
# Set up database (Update settings.py with your Postgres credentials)
python manage.py migrate
# Create admin user
python manage.py createsuperuser
# Start server
python manage.py runserver
```
Access Django Admin at `http://127.0.0.1:8000/admin` to add candidates.

## 2. Blockchain Setup (Hardhat)
```bash
cd smart-contract
# Install dependencies
npm install
# Start local node (Keep this terminal open)
npx hardhat node
```
In a **new terminal**:
```bash
cd smart-contract
# Deploy contract
npx hardhat run scripts/deploy.js --network localhost
```
**Important:** Copy the deployed contract address and paste it into `frontend/src/contracts/votingContract.ts`.

## 3. Frontend Setup (React)
```bash
cd frontend
# Install dependencies
npm install
# Start development server
npm run dev
```

## How to use:
1. **Admin:** Go to `http://localhost:5173/admin`.
2. **Sync:** Click "Sync Candidates" to push candidates from Django to the Blockchain.
3. **Start:** Click "Start Election".
4. **Vote:** Go to `http://localhost:5173/vote`, connect MetaMask, and cast your vote.
5. **Results:** Go to `http://localhost:5173/results` to see live counts from the blockchain.
