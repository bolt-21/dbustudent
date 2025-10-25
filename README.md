# Debre Berhan University Student Union Management System

A comprehensive web-based platform for managing student union activities, elections, clubs, complaints, and communications at Debre Berhan University.

## 🎯 System Overview

This system provides **four distinct login dashboards** for different user roles:

### 1. 👨‍🎓 Student Dashboard
- Register and create account
- Join and participate in clubs
- Vote in student elections
- View latest news and announcements
- Submit and track complaints
- Personal dashboard with activity tracking

### 2. 👔 President Admin Dashboard
- **Username**: `dbu10101020`
- **Password**: `Admin123#`
- **Capabilities**:
  - Approve clubs created by club admins
  - Create elections
  - Post news announcements
  - Resolve complaints
  - Upload documents to complaints
  - View system-wide statistics

### 3. 🏛️ Club Admin Dashboard
- **Username**: `dbu10101015`
- **Password**: `Admin1234#`
- **Capabilities**:
  - Create new clubs
  - Manage existing clubs
  - View posts
  - Write complaints
  - Upload documents

### 4. 📚 Academic Affairs Dashboard
- **Username**: `dbu10101016`
- **Password**: `Admin12345#`
- **Capabilities**:
  - Join clubs
  - Vote in elections
  - Post academic-related news
  - Resolve academic-related complaints
  - Upload documents to complaints

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB Atlas account (or local MongoDB)
- npm or yarn

### Installation Steps

1. **Clone the repository**
```bash
git clone <repository-url>
cd student-union-system
```

2. **Install dependencies**
```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

3. **Configure MongoDB Database**

Create or update `backend/.env` file with your MongoDB Atlas URI:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/student_union_db

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_here_make_it_very_long_and_secure
JWT_EXPIRE=7d

# Email Configuration (Optional)
EMAIL_PASSWORD=your_gmail_app_password_here

# File Upload Configuration
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads
```

**⚠️ IMPORTANT**: Replace `MONGODB_URI` with your actual MongoDB Atlas connection string!

4. **Start the Backend Server**
```bash
cd backend
npm run dev
```

You should see:
```
✅ MongoDB Connected: cluster0.xxxxx.mongodb.net
✅ Database: student_union_db
✅ Admin created: dbu10101020
✅ Admin created: dbu10101015
✅ Admin created: dbu10101016
✅ Server running on port 5000
```

5. **Start the Frontend (in a new terminal)**
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## 🔐 Login Instructions

1. Navigate to `http://localhost:5173/login`
2. Select your role from the four options:
   - **Student** - Register first, then login
   - **President Admin** - Use `dbu10101020` / `Admin123#`
   - **Club Admin** - Use `dbu10101015` / `Admin1234#`
   - **Academic Affairs** - Use `dbu10101016` / `Admin12345#`
3. Enter credentials and click "Login"
4. You'll be redirected to your role-specific dashboard

## 📋 Password Requirements

All passwords must meet these requirements:
- Minimum 8 characters
- At least one uppercase letter (A-Z)
- At least one lowercase letter (a-z)
- At least one digit (0-9)
- At least one special character (!@#$%^&*)

Example valid password: `Admin123#`

## 🎨 Features by Role

### President Admin Can:
✅ Approve clubs that are created by club admins
✅ Create and manage elections
✅ Post news and announcements
✅ Upload documents to complaints
✅ Resolve all types of complaints
✅ View system-wide analytics

### Club Admin Can:
✅ Create new student clubs
✅ Manage their clubs
✅ See all posts and news
✅ Write and submit complaints
✅ Upload documents

### Academic Affairs Can:
✅ Join clubs as a member
✅ Vote in student elections
✅ Post academic-related news
✅ Upload documents to complaints
✅ Resolve academic-related complaints only

### Students Can:
✅ Register and create accounts
✅ Join clubs
✅ Vote in elections
✅ View news and announcements
✅ Submit complaints

## 🗂️ Project Structure

```
student-union-system/
├── backend/
│   ├── middleware/          # Auth, validation, error handling
│   ├── models/              # MongoDB schemas (User, Club, Election, etc.)
│   ├── routes/              # API endpoints
│   │   ├── auth.js          # Authentication routes
│   │   ├── clubs.js         # Club management
│   │   ├── elections.js     # Election management
│   │   ├── complaints.js    # Complaint handling
│   │   └── ...
│   ├── utils/               # Helper functions
│   │   └── createAdmin.js   # Auto-create admin accounts
│   └── server.js            # Express server setup
├── src/
│   ├── components/
│   │   ├── Admin/           # Admin dashboard components
│   │   ├── Auth/            # Login/Register components
│   │   ├── Dashboard/       # User dashboards
│   │   └── Pages/           # Other pages
│   ├── contexts/            # React contexts (Auth, Notifications)
│   ├── services/            # API service layer
│   └── App.jsx              # Main app with routing
└── public/                  # Static assets
```

## 🔧 Technology Stack

### Frontend
- React 18.3
- React Router v7.7
- Tailwind CSS (for styling)
- Framer Motion (animations)
- Lucide React (icons)
- React Hot Toast (notifications)

### Backend
- Node.js & Express
- MongoDB with Mongoose
- JWT Authentication
- bcryptjs (password hashing)
- Express Validator
- Multer (file uploads)
- Nodemailer (email)

## 🔒 Security Features

- JWT-based authentication with role-based access control
- Password hashing with bcrypt (12 rounds)
- Account lockout after 5 failed login attempts
- Input validation and sanitization
- Rate limiting on API endpoints
- CORS protection
- Helmet security headers
- Protected routes on frontend and backend

## 📱 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new student
- `POST /api/auth/login` - Universal login (all roles)
- `GET /api/auth/profile` - Get user profile

### Clubs
- `GET /api/clubs` - List all clubs
- `POST /api/clubs` - Create new club (club admin)
- `PUT /api/clubs/:id/approve` - Approve club (president admin)

### Elections
- `GET /api/elections` - List elections
- `POST /api/elections` - Create election (president admin)
- `POST /api/elections/:id/vote` - Cast vote

### Complaints
- `GET /api/complaints` - List complaints
- `POST /api/complaints` - Submit complaint
- `PUT /api/complaints/:id/resolve` - Resolve complaint (admin)

### News
- `GET /api/news` - List news
- `POST /api/news` - Post news (president/academic affairs)

## 🐛 Troubleshooting

### Backend won't start
- Check that MongoDB URI is correct in `backend/.env`
- Ensure MongoDB Atlas cluster is running and accessible
- Verify all backend dependencies are installed (`npm install`)

### Can't login
- Verify the backend server is running on port 5000
- Check browser console for error messages
- Ensure you're using the correct credentials from this README
- Verify your password meets all requirements

### Admin accounts not created
- Check backend console logs for error messages
- Manually verify in MongoDB that users collection exists
- Try deleting existing users and restarting backend

## 📝 Additional Documentation

- [ADMIN_CREDENTIALS.md](./ADMIN_CREDENTIALS.md) - Complete credential reference
- [SYSTEM_DOCUMENTATION.md](./SYSTEM_DOCUMENTATION.md) - System architecture details

## 📧 Support

For issues or questions:
- Check the troubleshooting section above
- Review the backend console logs
- Verify MongoDB connection
- Ensure all dependencies are installed

## 📄 License

This project is licensed under the MIT License.

---

**Built for Debre Berhan University Student Union** 🎓
