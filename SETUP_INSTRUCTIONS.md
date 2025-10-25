# 📋 Setup Instructions

## ⚠️ IMPORTANT: You Must Fill .env File

Before running the application, you **MUST** configure your MongoDB database connection.

### Step-by-Step Setup:

#### 1. Create Backend .env File

Navigate to the `backend` folder and create a `.env` file:

```bash
cd backend
```

Create a new file named `.env` (or copy from `.env.example`):

**For Windows:**
```bash
copy .env.example .env
```

**For Mac/Linux:**
```bash
cp .env.example .env
```

#### 2. Fill in Your MongoDB Connection String

Open the `.env` file and update the `MONGODB_URI` line:

**Before:**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/student_union_db?retryWrites=true&w=majority
```

**After (with your actual credentials):**
```env
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/student_union_db?retryWrites=true&w=majority
```

### 🗄️ Getting MongoDB Atlas Connection String

If you don't have a MongoDB database yet:

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for a **FREE** account (no credit card required)
3. Create a new **FREE** cluster (M0 tier)
4. Click "Connect" button on your cluster
5. Choose "Connect your application"
6. Copy the connection string
7. Replace `<password>` with your database user password
8. Paste it into your `.env` file

### 📄 Complete .env File Example

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
# REPLACE THIS WITH YOUR MONGODB ATLAS CONNECTION STRING
MONGODB_URI=mongodb+srv://myusername:mypassword123@cluster0.xxxxx.mongodb.net/student_union_db?retryWrites=true&w=majority

# JWT Configuration (you can leave these as-is)
JWT_SECRET=your_super_secret_jwt_key_here_make_it_very_long_and_secure_change_this_in_production
JWT_EXPIRE=7d

# Email Configuration (Optional - only needed for password reset emails)
EMAIL_PASSWORD=your_gmail_app_password_here

# File Upload Configuration (you can leave these as-is)
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads
```

### ✅ Verify Your Setup

After creating the `.env` file with your MongoDB URI, run:

```bash
# Make sure you're in the backend directory
cd backend

# Install dependencies
npm install

# Start the server
npm run dev
```

**You should see:**
```
✅ MongoDB Connected: cluster0.xxxxx.mongodb.net
✅ Database: student_union_db
✅ Admin created: dbu10101020
✅ Admin created: dbu10101015
✅ Admin created: dbu10101016
✅ Server running on port 5000
```

If you see these messages, your setup is successful! ✅

### ❌ Common Errors

#### "MONGODB_URI is not defined in environment variables"
- You didn't create the `.env` file in the backend folder
- The file is named incorrectly (make sure it's `.env` not `env.txt` or `.env.txt`)

#### "MongooseServerSelectionError: Could not connect"
- Your MongoDB URI is incorrect
- Check your username and password in the connection string
- Verify your MongoDB Atlas cluster is running
- Check your network/firewall isn't blocking the connection
- Make sure you replaced `<password>` in the connection string

#### "Authentication failed"
- The password in your MongoDB connection string is wrong
- The database user doesn't have proper permissions
- Go to MongoDB Atlas → Database Access and verify your user credentials

### 🚀 After Backend is Running

Open a **NEW terminal window** and start the frontend:

```bash
# From the project root directory (not backend)
npm install
npm run dev
```

Then open your browser to: **http://localhost:5173**

### 🔑 Login Credentials

Once everything is running, use these credentials:

**President Admin:**
- Username: `dbu10101020`
- Password: `Admin123#`

**Club Admin:**
- Username: `dbu10101015`
- Password: `Admin1234#`

**Academic Affairs:**
- Username: `dbu10101016`
- Password: `Admin12345#`

**Student:** Click "Register" to create an account

---

## 📚 Additional Help

- [QUICK_START.md](./QUICK_START.md) - 5-minute setup guide
- [README.md](./README.md) - Complete documentation
- [ADMIN_CREDENTIALS.md](./ADMIN_CREDENTIALS.md) - All credentials
- [IMPLEMENTATION_COMPLETE.md](./IMPLEMENTATION_COMPLETE.md) - Feature list

## ✅ Setup Checklist

- [ ] Created `backend/.env` file
- [ ] Added MongoDB Atlas connection string to `.env`
- [ ] Installed backend dependencies (`cd backend && npm install`)
- [ ] Installed frontend dependencies (`npm install`)
- [ ] Started backend server (`cd backend && npm run dev`)
- [ ] Backend shows "MongoDB Connected" and "Admin created" messages
- [ ] Started frontend (`npm run dev` from project root)
- [ ] Can access http://localhost:5173
- [ ] Can login with test credentials

**If all boxes are checked, you're ready to use the system!** 🎉
