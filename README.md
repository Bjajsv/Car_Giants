Car Giants - Vehicle Inspection & Reconditioning Management System

[![Node.js](https://img.shields.io/badge/Node.js-v20%2B-green)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18-blue)](https://reactjs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-brightgreen)](https://mongodb.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

**Car Giants** is a full-stack web application designed for professional car inspection, valeting, reconditioning, and used-car dealership workshops. It digitizes the entire workflow from vehicle intake → detailed inspection → damage reporting → quotation → approval → reconditioning.

Perfect for used-car dealers, auction houses, detailing centers, or any business that needs to inspect and quote repairs on vehicles at scale.

🚀 Live Demo (if deployed)
Coming soon / Your deployment here

✨ Key Features

- **Complete Vehicle Inspection Workflow** with 360° photo uploads (exterior, interior, damage close-ups)
- **Smart Vehicle Selector** – Year/Make/Model/Trim powered by CarQuery API + pre-seeded database (30,000+ models)
- **Damage Marking & Reporting** – Inspectors mark dents, scratches, tire wear, etc.
- **Automated/Manual Quotations** – Generate professional repair quotes instantly
- **Cloudinary Integration** – Secure, high-quality image storage for all inspection photos
- **Multi-User Roles**
  - Admin (full dashboard access)
  - Inspectors/Users (create & manage inspections)
  - Clients (car owners)
- **Admin Dashboard**
  - View today's inspections
  - Manage users, clients, cars, quotations
  - Real-time stats
- **Secure Admin Authentication** with JWT + password reset via email
- **Responsive Admin Panel** built with React + Vite

📂 Project Structure

```
CAR-GIANTS/
├── admin/                  # React + Vite Admin Dashboard (Frontend)
│   ├── src/
│   ├── public/
│   └── vite.config.js
├── backend/                # Node.js + Express API
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── seed/
│   ├── utils/
│   └── server.js
├── .env.example
├── package.json
└── README.md
```
🛠 Tech Stack

| Layer           | Technology                                      |
|-----------------|-------------------------------------------------|
| Frontend        | React 18, Vite, Tailwind/CSS (in admin panel)  |
| Backend         | Node.js, Express.js                             |
| Database        | MongoDB + Mongoose                              |
| Authentication  | JWT + bcrypt                                    |
| File Storage    | Cloudinary                                      |
| Email           | Nodemailer                    |
| Vehicle Data    | CarQuery API + local seeding                    |
| Deployment      | Frontend: Vercel <br>Backend: Render |

🚗 Screenshots

- Login / Dashboard
- New Inspection Form
- Photo Upload Grid
- Quotation PDF Preview
- Today's Inspections View

⚙️ Installation & Setup

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/car-giants.git
cd car-giants
```

2. Setup Backend
```bash
cd backend
npm install
```

Create `.env` file in `/backend`:
```env
PORT=5000
MONGODB_URI=your_mongodb_atlas_uri
JWT_SECRET=your_very_long_random_secret_here
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
CLIENT_URL=http://localhost:5173          # Vite dev server
EMAIL_USER=your_smtp_email@gmail.com
EMAIL_PASS=your_app_password
```

3. Setup Frontend (Admin Panel)
```bash
cd ../admin
npm install
```

Create `.env` in `/admin` (Vite uses VITE_ prefix):
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

4. Run the project

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
# → Server running on http://localhost:5000
```

**Terminal 2 - Frontend:**
```bash
cd admin
npm run dev
# → Admin panel: http://localhost:5173
```

First time startup will automatically:
- Connect to MongoDB
- Seed all car makes & models (30,000+ entries)

5. Default Admin Login
After first start, register your first admin at:
```
POST http://localhost:5000/api/admin/register
{
  "name": "John Admin",
  "email": "admin@cargiants.com",
  "password": "yourstrongpassword123"
}
```

Or use the `/api/admin/register` endpoint from frontend.

🛣 API Routes Overview

| Prefix             | Description                       |
|--------------------|-----------------------------------|
| `/api/admin`       | All admin functions (protected)   |
| `/api/user`        | Inspector/staff endpoints         |
| `/api/client`      | Client management                 |
| `/api/car-query`   | CarQuery API proxy                |

🚀 Deployment

Backend (Render )
- Push backend folder
- Set all env vars
- Set start command: `node server.js`

Frontend (Vercel)
- Connect GitHub repo → select `/admin` folder as root
- Set build command: `npm run build`
- Output directory: `dist`

## 🚀 Live Demo

Car Giants is now live and fully functional!**

🔗 Admin Dashboard**: [https://admin.automovit.co.ke](https://admin.automovit.co.ke)

Default Admin Login (for demo/testing):
  Email : `admin@automovit.co.ke`
  Password  : `admin123`

> ⚠️ Note: This is a production deployment for AutoMovit Kenya – a real vehicle reconditioning company in Nairobi.  
> Please use it respectfully (no spam, no deleting data). Feel free to explore, create test inspections, upload photos, and see the full workflow in action!

### Quick Tour Links (once logged in)
- Dashboard Overview → `/dashboard`
- Today's Inspections → `/inspections/today`
- Start New Inspection → `/inspections/new`
- All Quotations → `/quotations`
- Clients & Cars → `/clients` / `/cars`

### Mobile-Friendly Inspector View
The platform works perfectly on tablets and phones — ideal for technicians on the workshop floor.

⭐ **Star this repo if you like it** — and feel free to deploy your own branded version!


🤝 Contributing

Contributions are welcome! Feel free to:
- Fix bugs
- Add new inspection categories
- Improve UI/UX
- Add PDF quotation export
- Add mobile inspector app (future idea)

📄 License

MIT License – feel free to use this for personal or commercial projects.

---

**Car Giants** – Turn every car inspection into profit.  
Built for real workshops, by developers who understand the hustle.

Made with ❤️ for the automotive reconditioning industry
