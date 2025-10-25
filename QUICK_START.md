# 🚀 Quick Start Guide

## ⚡ 5-Minute Setup

### Step 1: Configure MongoDB (REQUIRED)

You need to add your MongoDB connection string to the backend `.env` file.

1. Open `backend/.env` file
2. Find the line: `MONGODB_URI=mongodb://localhost:27017/student_union_db`
3. Replace it with your MongoDB Atlas connection string

**Example:**
```env
MONGODB_URI=mongodb+srv://yourusername:yourpassword@cluster0.xxxxx.mongodb.net/student_union_db
```

**Don't have MongoDB Atlas?**
- Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
- Create a free account (no credit card required)
- Create a new cluster
- Get your connection string from "Connect" → "Connect your application"

### Step 2: Install Dependencies

```bash
# Frontend dependencies
npm install

# Backend dependencies
cd backend
npm install
cd ..
```

### Step 3: Start the Backend

```bash
cd backend
npm run dev
```

**Expected output:**
```
✅ MongoDB Connected: cluster0.xxxxx.mongodb.net
✅ Database: student_union_db
✅ Admin created: dbu10101020
✅ Admin created: dbu10101015
✅ Admin created: dbu10101016
✅ Server running on port 5000
```

### Step 4: Start the Frontend (New Terminal)

```bash
npm run dev
```

**Expected output:**
```
  VITE v5.4.8  ready in 823 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### Step 5: Login

Open your browser and go to: **http://localhost:5173/login**

## 🔑 Test Credentials

### President Admin
```
Username: dbu10101020
Password: Admin123#
```
**What can I do?**
- Approve clubs
- Create elections
- Post news
- Resolve complaints

### Club Admin
```
Username: dbu10101015
Password: Admin1234#
```
**What can I do?**
- Create clubs
- Manage clubs
- Write complaints

### Academic Affairs
```
Username: dbu10101016
Password: Admin12345#
```
**What can I do?**
- Join clubs
- Vote in elections
- Post academic news
- Resolve academic complaints

### Student Account
Click "Register" on the Student login page to create an account.

## 🎯 Testing the System

### Test Flow 1: Club Creation Workflow
1. Login as **Club Admin** (dbu10101015)
2. Go to Clubs page
3. Create a new club
4. Logout
5. Login as **President Admin** (dbu10101020)
6. Go to Clubs page
7. Approve the club created by club admin

### Test Flow 2: Election Process
1. Login as **President Admin** (dbu10101020)
2. Go to Elections page
3. Create a new election
4. Logout
5. Login as **Student** or **Academic Affairs**
6. Go to Elections page
7. Cast your vote

### Test Flow 3: Complaint Handling
1. Login as **Club Admin** or **Student**
2. Go to Complaints page
3. Submit a complaint
4. Logout
5. Login as **President Admin** (dbu10101020)
6. Go to Complaints page
7. Resolve the complaint

## ❗ Common Issues

### "Cannot connect to MongoDB"
- Make sure you updated the `MONGODB_URI` in `backend/.env`
- Check your internet connection
- Verify your MongoDB Atlas cluster is running

### "Port 5000 already in use"
- Another application is using port 5000
- Change the PORT in `backend/.env` to 5001 or any other available port

### "Invalid credentials"
- Check that you typed the username and password correctly
- Usernames are case-insensitive but passwords are case-sensitive
- Make sure your password meets all requirements

### Admin accounts not created
- Check the backend console for error messages
- Verify MongoDB connection is successful
- Try restarting the backend server

## 📞 Need Help?

1. Check the backend console logs for detailed error messages
2. Read the [README.md](./README.md) for detailed documentation
3. Review [ADMIN_CREDENTIALS.md](./ADMIN_CREDENTIALS.md) for credential details

## ✅ Success Checklist

- [ ] MongoDB URI configured in `backend/.env`
- [ ] Backend dependencies installed (`cd backend && npm install`)
- [ ] Frontend dependencies installed (`npm install`)
- [ ] Backend server running on port 5000
- [ ] Frontend running on port 5173
- [ ] Can access login page at http://localhost:5173/login
- [ ] Can login with test credentials
- [ ] Redirected to role-specific dashboard after login

**If all items are checked, you're ready to use the system!** 🎉
