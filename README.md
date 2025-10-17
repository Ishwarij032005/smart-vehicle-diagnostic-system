# Smart Vehicle Diagnostic System

A compact full-stack project (React + Node + MongoDB) demonstrating vehicle sensor ingestion and light-weight fault detection logic suitable for automotive internships/placements.

## What you get
- Frontend: React app (Vite) with a dashboard to paste sensor CSV lines and run a simple ML-like prediction.
- Backend: Node + Express API with user auth (JWT) and report storage in MongoDB.
- Seed script creates an admin user: admin@demo.com / adminpass

## Quick start (local)
1. Backend
   - cd backend
   - npm install
   - cp .env.example .env
   - edit .env if needed
   - npm run seed
   - npm run start

2. Frontend
   - cd frontend
   - npm install
   - npm run dev
   - Open http://localhost:3002

## Resume-friendly description
**Smart Vehicle Diagnostic System** — Full-stack diagnostic dashboard using React, Node.js and MongoDB. Integrates a lightweight in-browser prediction heuristic to detect engine overheating, low battery and other simple faults from sensor inputs. Useful demo for automotive & embedded systems roles.

