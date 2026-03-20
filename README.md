# ReadMe-file-generator
![License](https://img.shields.io/badge/license-MIT-blue)
![Language](https://img.shields.io/badge/Language-Node.js-informational)
![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen)




<p align="center">
 <img width="915" height="460" alt="Screenshot 2026-03-20 145900" src="https://github.com/user-attachments/assets/5a3229d3-5c00-4f7c-bdc4-4368f6f9c2ac" />
</p>
Created this readme with this application itself

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Environment Variables](#environment-variables)
- [Getting Started](#getting-started)
- [API Reference](#api-reference)
- [Contributing](#contributing)

## Overview

ReadMe-file-generator is a tool designed to analyze a GitHub repository and generate a README file based on its content. It aims to simplify the process of creating and maintaining repository documentation, making it easier for developers to focus on their projects.

## Key Features

* Analyzes GitHub repository data
* Generates a README file based on repository content
* Utilizes GitHub API for data retrieval
* Handles repository structure and dependencies
* Supports various data parsing and utilities

## Tech Stack

- **Express** — Handles server and routing
- **Mongoose** — Manages database interactions
- **Octokit** — Interfaces with the GitHub API
- **Zod** — Provides validation and parsing functionality
- **Node.js** — Runtime environment
- **Redis** — Caching
- **React.js** — frontend framework
- **toastify** —for alert notifications
- **JWT** — for authorization
- **bcrypt** — for hashing

## Project Structure
```text
ReadMe-file-generator/
├── backend/
│   ├── aiservice/
│   ├── app.js
│   ├── config/
│   ├── controllers/
│   ├── db/
│   ├── gitdata/
│   ├── middlewares/
│   ├── package.json
│   ├── redis/
│   ├── routes/
│   ├── server.js
│   └── services/
├── frontend/
│   ├── .env
│   ├── .gitignore
│   ├── README.md
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   ├── public/
│   ├── src/
│   │   ├── App.tsx
│   │   ├── components/
│   │   ├── config/
│   │   ├── context/
│   │   ├── index.css
│   │   ├── main.tsx
│   │   ├── pages/
│   │   └── sections/
│   ├── tsconfig.app.json
│   ├── tsconfig.json
│   └── tsconfig.node.json
```

## Environment Variables

Create a `.env` file in the root directory:
```env
PORT = 3000
MONGODB_URL = mongodb://localhost:27017/readmeGenerator
GITHUB_TOKEN = your pat token
GROQ_API_KEY = your api key
JWT_SECRET = your secret
UPSTASH_REDIS_REST_URL=upstash url
UPSTASH_REDIS_REST_TOKEN= upstash rest token
```

## Getting Started

1. **Clone the repository**
```bash
git clone https://github.com/username/ReadMe-file-generator.git
cd ReadMe-file-generator
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env
# Edit .env with your values
```

4. **Run the application**
```bash
npm start
```

## API Reference
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST   | `/api/auth/login` | Logs in the user |
| POST   | `/api/auth/register` | registers  the user |
| POST   | `/api/git/giturl` | fetches data from the user given githun repo |
| GET   | `/api/data/readmes` | fetches readmes of the user |
| GET  | `/api/data/:readmeId` | details of a generated readme |
## Contributing

Contributions are welcome! To get started:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'Add your feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a pull request

Please open an issue first for major changes to discuss what you'd like to change.
