# 🚀 Campus Hub AI - Complete Setup Guide

## Step-by-Step Installation

### Step 1: Install Dependencies

#### Backend (Server)
```powershell
# Navigate to server directory
cd server

# Install all backend packages
npm install
```

This will install:
- express (web framework)
- mongoose (MongoDB ODM)
- @google/generative-ai (Gemini AI SDK)
- multer (file upload)
- cors (cross-origin requests)
- dotenv (environment variables)
- nodemon (dev auto-restart)

#### Frontend (Client)
```powershell
# Navigate to client directory (open new terminal)
cd client

# Install all frontend packages
npm install
```

This will install:
- react & react-dom
- react-router-dom (routing)
- react-masonry-css (grid layout)
- vite (build tool)
- tailwindcss (styling)
- postcss & autoprefixer

---

### Step 2: Configure Environment Variables

#### Create Server `.env` File

```powershell
cd server
cp .env.example .env
```

#### Edit `.env` with your credentials:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
NODE_ENV=development
```

#### How to get API Keys:

**MongoDB Atlas:**
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for free account
3. Create new cluster (free tier M0)
4. Click "Connect" → "Connect your application"
5. Copy connection string
6. Replace `<username>` and `<password>` with your credentials

**Google Gemini API:**
1. Go to https://makersuite.google.com/app/apikey
2. Sign in with Google account
3. Click "Create API Key"
4. Copy the API key
5. Paste in `.env` file

---

### Step 3: Start Development Servers

#### Terminal 1 - Backend Server
```powershell
cd server
npm run dev
```

You should see:
```
🚀 Server running on http://localhost:5000
✅ MongoDB connected
```

#### Terminal 2 - Frontend Server
```powershell
cd client
npm run dev
```

You should see:
```
  VITE v6.0.5  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

---

### Step 4: Access the Application

Open your browser and navigate to:
```
http://localhost:3000
```

You should see the Campus Hub AI interface with:
- Sidebar navigation
- Feed page (empty initially)
- Upload Notice button

---

## 🧪 Testing the Application

### Test 1: Upload Your First Notice

1. Click "Upload Notice" button
2. Select any poster/notice image (JPG, PNG)
3. Click "Process with AI"
4. Wait 2-4 seconds for AI processing
5. New card should appear in feed

**Sample Poster Ideas:**
- Create a simple exam schedule poster
- Event announcement with date
- Sports tournament notice
- Placement drive announcement

### Test 2: Navigation

Click each menu item:
- ✅ Feed (main page with notices)
- ✅ Timeline (coming soon page)
- ✅ Saved (coming soon page)
- ✅ Settings (coming soon page)
- ✅ Chat (community channels)
- ✅ Search (via search bar)

### Test 3: API Health Check

Open browser and visit:
```
http://localhost:5000/api/health
```

Should return:
```json
{
  "status": "Server is running",
  "timestamp": "...",
  "mongodb": "connected"
}
```

---

## 📊 Verify MongoDB Data

### Option 1: MongoDB Compass
1. Download MongoDB Compass
2. Connect using your MongoDB URI
3. Navigate to `campushub` database
4. Check `notices` collection

### Option 2: MongoDB Atlas Web UI
1. Login to MongoDB Atlas
2. Browse Collections
3. View `campushub.notices`

---

## 🐛 Common Issues & Solutions

### Issue 1: MongoDB Connection Failed
**Error:** `MongoNetworkError: failed to connect`

**Solutions:**
- Verify MongoDB URI in `.env`
- Check internet connection
- Whitelist your IP in MongoDB Atlas:
  - Network Access → Add IP Address → Add Current IP

### Issue 2: Gemini API Error
**Error:** `API key not valid`

**Solutions:**
- Double-check API key (no spaces)
- Ensure Gemini API is enabled
- Check quota/rate limits in Google AI Studio

### Issue 3: File Upload Failed
**Error:** `No file uploaded` or `Failed to process`

**Solutions:**
- Verify file size < 10MB
- Check file format (JPEG, PNG, GIF, WebP)
- Ensure `uploads/` directory exists in server folder

### Issue 4: Frontend Not Loading
**Error:** Blank page or build errors

**Solutions:**
```powershell
cd client
rm -rf node_modules
npm install
npm run dev
```

### Issue 5: CORS Error
**Error:** `Access-Control-Allow-Origin`

**Solutions:**
- Verify Vite proxy in `vite.config.js`
- Check backend CORS middleware
- Ensure both servers are running

---

## 🎯 Development Workflow

### Daily Development
```powershell
# Terminal 1 - Backend
cd server
npm run dev

# Terminal 2 - Frontend
cd client
npm run dev
```

### Making Changes

**Backend Changes:**
- Edit `server/server.js`
- Nodemon will auto-restart server
- No manual restart needed

**Frontend Changes:**
- Edit files in `client/src/`
- Vite will hot-reload automatically
- Changes appear instantly

---

## 📦 Building for Production

### Frontend Build
```powershell
cd client
npm run build
```

Creates optimized build in `client/dist/`

### Backend Production
```powershell
cd server
npm start
```

Runs server without nodemon (production mode)

---

## 🔍 Monitoring & Debugging

### View Server Logs
Backend terminal shows:
- API requests
- MongoDB queries
- AI processing status
- Errors

### Browser Console
- Network tab: API calls
- Console: Frontend errors
- React DevTools: Component state

### MongoDB Logs
Atlas Dashboard → Metrics → Real-time Performance

---

## 📱 Mobile Testing

### Local Network Access
```powershell
cd client
npm run dev -- --host
```

Access from phone using your computer's IP:
```
http://192.168.x.x:3000
```

---

## 🚀 Next Steps

After successful setup:

1. **Customize Branding**
   - Edit logo in `Sidebar.jsx`
   - Change color scheme in `tailwind.config.js`

2. **Add Sample Data**
   - Upload 5-10 test posters
   - Verify different categories

3. **Explore Features**
   - Test all navigation pages
   - Try search functionality
   - Check community chat

4. **Extend Functionality**
   - Add user authentication
   - Implement saved notices
   - Build timeline calendar view

---

## 💡 Pro Tips

1. **Fast Development**
   - Use browser auto-refresh
   - Keep both terminals visible
   - Monitor console for errors

2. **AI Processing**
   - Better quality images = better results
   - Clear, readable text works best
   - Include dates in YYYY-MM-DD format

3. **Performance**
   - Optimize images before upload
   - Use Chrome DevTools Lighthouse
   - Monitor MongoDB query performance

4. **Debugging**
   - Check backend logs first
   - Use React DevTools
   - Test API endpoints directly

---

## 📞 Support

If you encounter issues:

1. Check this setup guide
2. Review README.md
3. Check console/server logs
4. Verify all dependencies installed
5. Ensure environment variables are correct

---

**Happy Coding! 🎉**

Start building amazing features for your campus community!
