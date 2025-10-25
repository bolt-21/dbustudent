# Admin Login Credentials

## System Overview

The Student Union Management System has four different login roles:

### 1. Student Login
- **How to access**: Students can register by clicking "Register" on the student login page
- **Capabilities**:
  - Join clubs
  - Vote in elections
  - View news
  - Submit complaints

### 2. President Admin
- **Username**: `dbu10101020`
- **Password**: `Admin123#`
- **Capabilities**:
  - Approve clubs created by club admins
  - Create elections
  - Post news announcements
  - Resolve complaints
  - Upload documents to complaints
  - View all system statistics

### 3. Club Admin
- **Username**: `dbu10101015`
- **Password**: `Admin1234#`
- **Capabilities**:
  - Create new clubs
  - Manage clubs
  - View posts
  - Write complaints
  - Upload documents

### 4. Academic Affairs Admin
- **Username**: `dbu10101016`
- **Password**: `Admin12345#`
- **Capabilities**:
  - Join clubs
  - Vote in elections
  - Post academic-related news
  - Resolve academic-related complaints
  - Upload documents to complaints

## How to Login

1. Navigate to the login page
2. Select your role from the four options displayed:
   - 👨‍🎓 Student
   - 👔 President Admin
   - 🏛️ Club Admin
   - 📚 Academic Affairs
3. Enter your username and password
4. Click "Login"

## Important Notes

- All admin accounts are automatically created when the backend server starts
- The MongoDB database must be running and properly configured in the backend `.env` file
- Students must register through the registration form (only available for Student role)
- Admin passwords follow strict security requirements:
  - Minimum 8 characters
  - Must contain uppercase letters
  - Must contain lowercase letters
  - Must contain numbers
  - Must contain special symbols

## Database Configuration

Make sure your backend `.env` file contains:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key_here
PORT=5000
```

## Starting the Application

### Backend (Terminal 1):
```bash
cd backend
npm install
npm run dev
```

### Frontend (Terminal 2):
```bash
npm install
npm run dev
```

The backend will automatically create all admin accounts on first startup.
