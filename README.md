# NTI Final Project – My Store

The project has three separate apps:

| Folder       | What it is                              | Runs on                 |
|--------------|-----------------------------------------|-------------------------|
| `backend/`   | Node.js + Express + MongoDB REST API    | http://localhost:3000   |
| `frontend/`  | Angular storefront (customers)          | http://localhost:4200   |
| `dashboard/` | Angular admin dashboard (admins only)   | http://localhost:4300   |

## Run it

```bash
# 1) API
cd backend
npm install
npm run dev        # or: npm start

# 2) Storefront
cd frontend
npm install
npm start          # http://localhost:4200

# 3) Admin dashboard
cd dashboard
npm install
npm start          # http://localhost:4300
```

Log in to the dashboard with an admin account at http://localhost:4300/login.
If an admin logs in from the storefront, they are sent to the dashboard login.

URLs for each app are set in its `environment/env.ts` (and `env.prod.ts` for production builds).
