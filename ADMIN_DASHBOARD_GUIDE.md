# Admin Dashboard - Complete Guide

## 🔐 Admin Login Credentials

- **Email**: `admin@studysphere.com`
- **Password**: `Admin2025!`
- **URL**: `http://localhost:3000/admin`

## 🚀 Quick Start

### 1. Start Backend
```bash
cd StudySphere-backend
npm run dev
```

The backend will automatically create the default admin account on first MongoDB connection.

### 2. Start Frontend
```bash
cd StudySphere
npm start
```

### 3. Access Admin Dashboard
1. Navigate to: `http://localhost:3000/admin`
2. Enter credentials:
   - Email: `admin@studysphere.com`
   - Password: `Admin2025!`
3. Click "Login to Dashboard"

## 📊 Dashboard Features

### Tab 1: Users
- **All Registered Users**: Complete list with name, email, type, status
- **Online Status**: Shows users who logged in within last 30 minutes
- **Actions**: Send message button for each user
- **Send Message**: Button to send messages to selected users

### Tab 2: Activities
- **User Activities**: Complete activity log
- **Activity Types**: 
  - Registration
  - Login/Logout
  - Profile Updates
  - Session Completion
  - Quiz Completion
  - Achievement Unlocked
- **Timestamps**: All activities with dates and times

### Tab 3: Messages
- **Send Messages**: Create new messages
- **Message Options**:
  - Individual messages to selected users
  - Announcements to all users
- **Message Management**: View sent messages

## 💬 Messaging System

### Admin Side (Dashboard)
1. Go to "Messages" tab or click "Send Message" from Users tab
2. Choose:
   - **Individual Message**: Select one or multiple users
   - **Announcement**: Check "Send as announcement" (goes to all users)
3. Enter subject and content
4. Click "Send Message"

### User Side (Dashboard)
1. Users see messages in their Dashboard
2. Unread messages show with badge count
3. Click message to read (automatically marks as read)
4. Messages refresh every 30 seconds

## 🔒 Security Features

### Authentication
- Email and password authentication
- Default admin: `admin@studysphere.com` / `Admin2025!`
- Secure password hashing with bcrypt
- Admin tokens stored separately from user tokens
- JWT-based authentication with 24-hour expiration

### Authorization
- All admin routes protected with `adminAuth` middleware
- Token validation on every request
- Automatic logout on token expiration

### Data Protection
- Passwords hashed with bcrypt
- No password data in responses
- Secure token storage

## 📋 API Endpoints

### Admin Authentication
- `POST /api/admin/login` - Admin login

### Dashboard Data
- `GET /api/admin/dashboard` - Dashboard statistics
- `GET /api/admin/users` - All users (paginated)
- `GET /api/admin/activities` - User activities
- `GET /api/admin/online-users` - Currently online users
- `GET /api/admin/messages` - All messages

### Messaging
- `POST /api/admin/messages` - Send message/announcement
- `GET /api/messages` - Get user's messages (user endpoint)
- `PUT /api/messages/:id/read` - Mark message as read (user endpoint)

## 🎨 UI Design

### Color Scheme
- **Primary Blue**: `#1976d2` (header, buttons, accents)
- **Background**: White (`#ffffff`) and light gray (`#f5f5f5`)
- **Cards**: White with subtle shadows
- **Status Colors**:
  - Online: Green (`#4caf50`)
  - Offline: Gray
  - Primary actions: Blue

### Layout
- Responsive grid system
- Professional Material-UI components
- Clean spacing and typography
- Intuitive navigation with tabs

## ✅ Features Checklist

- ✅ Secure admin login with password authentication
- ✅ Dashboard with user list and online status
- ✅ Activity log showing all user actions
- ✅ Messaging system (individual + announcements)
- ✅ User message inbox in their dashboard
- ✅ JWT authentication and authorization
- ✅ MongoDB data persistence
- ✅ Professional white/blue UI design
- ✅ Responsive layout
- ✅ Real-time online status tracking

## 🧪 Testing the Complete Flow

### Test Admin Login
1. Go to `/admin`
2. Enter credentials
3. Should redirect to `/admin/dashboard`

### Test User Management
1. View Users tab
2. See all registered users
3. Check online status (login as user to see status change)

### Test Activity Logging
1. Register a new user (creates activity)
2. Login as user (creates activity)
3. Complete a quiz (creates activity)
4. Check Activities tab in admin dashboard

### Test Messaging
1. Admin: Send message to specific user
2. User: Login and check dashboard
3. User: See message, click to read
4. User: Message marked as read automatically

### Test Announcements
1. Admin: Send announcement (check "Send as announcement")
2. All users receive the message
3. Users see it in their dashboard

## 🐛 Troubleshooting

### Admin Login Fails
- Check backend is running
- Verify MongoDB connection
- Check admin account was created (check console logs)
- Verify credentials: `admin@studysphere.com` / `Admin2025!`
- Try restarting backend to recreate admin account if needed

### No Users Showing
- Register some test users first
- Check MongoDB connection
- Verify User model is working

### Messages Not Appearing
- Check user is logged in
- Verify token is valid
- Check browser console for errors
- Refresh dashboard (auto-refresh every 30s)

### Online Status Not Working
- Users must login to show as online
- Status updates based on login activity within last 30 minutes
- Check UserActivity collection has login entries

## 📝 Notes

- Default admin account: `admin@studysphere.com` / `Admin2025!`
- Admin account is created automatically on backend startup
- Admin tokens are separate from user tokens
- Messages are stored in MongoDB and persist
- Online status is calculated based on recent login activities
- All activities are logged automatically

## 🎉 Complete Implementation

The admin dashboard is fully functional with:
- Secure authentication ✅
- User management ✅
- Activity tracking ✅
- Messaging system ✅
- Professional UI ✅

Everything works end-to-end on `localhost:3000/admin`! 🚀

