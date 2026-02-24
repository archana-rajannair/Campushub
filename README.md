# 🎓 Campus Hub AI - Smart Notice Board System

![Campus Hub AI](https://img.shields.io/badge/AI-Powered-cyan)
![React](https://img.shields.io/badge/React-18.3.1-blue)
![Node.js](https://img.shields.io/badge/Node.js-Express-green)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-brightgreen)
![Gemini](https://img.shields.io/badge/AI-Gemini%201.5%20Flash-orange)

An intelligent unified campus ecosystem that transforms traditional physical notice boards into a modern, AI-powered digital platform. Uses Google's Gemini 1.5 Flash AI to convert poster images into structured, searchable digital cards with automated summarization and deadline tracking.

## ✨ Features

- 🤖 **AI-Powered OCR**: Extract text from poster images using Gemini Vision AI
- 📝 **Intelligent Summarization**: Auto-generates 2-3 key bullet points
- 🏷️ **Smart Categorization**: Automatic classification (Alert, Event, Exam, Sports, Placement, General)
- 📅 **Deadline Extraction**: Identifies and extracts important dates
- ✅ **Verification System**: Role-based verified notices
- 🎨 **Masonry Feed**: Pinterest-style responsive card layout
- 💬 **Community Channels**: Group chat with official/community separation
- 🔍 **AI Search**: Full-text search (coming soon)
- 📱 **Mobile-First**: Fully responsive design

## 🛠️ Technology Stack

### Frontend
- React.js 18.3.1
- React Router DOM 6.22.0
- Tailwind CSS 3.4.17
- React Masonry CSS 1.0.16
- Vite 6.0.5

### Backend
- Node.js + Express.js 4.21.2
- MongoDB + Mongoose 8.1.0
- Google Generative AI 0.21.0 (Gemini 1.5 Flash)
- Multer 1.4.5 (file upload)
- CORS 2.8.5

## 📋 Prerequisites

- Node.js v18 or higher
- MongoDB Atlas account (free tier)
- Google AI Studio API key (Gemini)
- Git

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/campushub-ai.git
cd campushub-ai
```

### 2. Backend Setup

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Create .env file
cp .env.example .env
```

**Edit `.env` file with your credentials:**

```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/campushub?retryWrites=true&w=majority
GEMINI_API_KEY=AIzaSy...your_api_key_here
NODE_ENV=development
```

**Get your API keys:**
- MongoDB: [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Gemini AI: [Google AI Studio](https://makersuite.google.com/app/apikey)

```bash
# Start backend server
npm run dev
```

Server will run on `http://localhost:5000`

### 3. Frontend Setup

```bash
# Open new terminal and navigate to client directory
cd client

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend will run on `http://localhost:3000`

## 📁 Project Structure

```
CampushubAI/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Header.jsx
│   │   │   └── NoticeCard.jsx
│   │   ├── pages/         # Page components
│   │   │   ├── Feed.jsx
│   │   │   ├── Timeline.jsx
│   │   │   ├── Saved.jsx
│   │   │   ├── Settings.jsx
│   │   │   ├── Chat.jsx
│   │   │   └── Search.jsx
│   │   ├── App.jsx        # Root component with routing
│   │   ├── main.jsx       # React entry point
│   │   └── index.css      # Global styles
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
│
└── server/                # Node.js backend
    ├── server.js          # Express server + API routes
    ├── uploads/           # Uploaded poster images
    ├── package.json
    ├── .env.example
    └── .gitignore
```

## 🔌 API Endpoints

### GET `/api/notices`
Fetch all notices from database

**Response:**
```json
[
  {
    "_id": "...",
    "title": "Mid-Semester Examination",
    "summary": ["Exam dates: March 15-20", "Fee: ₹500 by March 10"],
    "deadline": "2026-03-10",
    "category": "Exam",
    "verified": true,
    "imageUrl": "/uploads/...",
    "addToCalendar": true,
    "createdAt": "2026-02-04T10:30:00.000Z"
  }
]
```

### POST `/api/notices/upload`
Upload poster image and process with AI

**Request:**
- Content-Type: `multipart/form-data`
- Field: `poster` (image file)
- Max Size: 10 MB
- Formats: JPEG, PNG, GIF, WebP

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "title": "Tech Fest 2026",
    "summary": ["Annual tech fest on March 25-27", "Registration open until March 20"],
    "deadline": "2026-03-20",
    "category": "Event",
    "verified": false,
    "imageUrl": "/uploads/...",
    "metadata": {
      "extractedText": "...",
      "processingTime": 2340
    }
  }
}
```

### DELETE `/api/notices/:id`
Delete a specific notice

### GET `/api/health`
Health check endpoint

## 🎨 Features Walkthrough

### 1. Upload Notice
1. Click "Upload Notice" button
2. Select poster image (< 10MB)
3. Click "Process with AI"
4. AI extracts text, generates summary, and creates card (2-4 seconds)
5. New notice appears in feed

### 2. AI Processing
- **OCR**: Extracts all text from poster
- **Summarization**: Generates 2-3 key bullet points
- **Categorization**: Auto-assigns category based on keywords
- **Deadline Detection**: Identifies dates in various formats
- **Verification**: Auto-verifies Alerts and Exams

### 3. Category System
- **Alert** (Green): Urgent announcements
- **Event** (Orange/Pink): Fests, workshops, seminars
- **Exam** (Red): Examinations, tests
- **Sports** (Blue): Tournaments, matches
- **Placement** (Purple): Job opportunities, recruitment
- **General** (Gray): Other notices

### 4. Community Chat
- Official verified channels (Placement Cell, Department)
- Community groups (Clubs, Study Groups)
- Mute non-official channels option
- Unread message indicators

## 🧪 Testing the App

### Test Upload Flow
1. Start both servers (backend + frontend)
2. Navigate to Feed page
3. Click "Upload Notice"
4. Upload a sample poster image
5. Verify AI processing and card creation

### Sample Test Images
Create test posters with:
- Event announcements
- Exam schedules
- Sports tournament notices
- Placement opportunities

## 🚀 Deployment

### Frontend (Vercel)
```bash
cd client
npm run build
# Deploy dist/ folder to Vercel
```

### Backend (Render/Heroku)
```bash
cd server
# Push to GitHub
# Connect to Render/Heroku
# Set environment variables
```

## 📊 Database Schema

```javascript
{
  title: String (required, max 200 chars),
  summary: [String] (required, 1-5 points),
  deadline: String (YYYY-MM-DD or "Not specified"),
  category: String (enum),
  verified: Boolean,
  imageUrl: String (required),
  addToCalendar: Boolean,
  createdAt: Date,
  metadata: {
    extractedText: String,
    processingTime: Number
  }
}
```

## 🔒 Security Notes

- ✅ Never commit `.env` file
- ✅ Rotate API keys periodically
- ✅ Use environment variables for sensitive data
- ✅ Validate file uploads (size, type)
- ✅ Sanitize user inputs

## 🐛 Troubleshooting

### MongoDB Connection Error
- Check MongoDB URI in `.env`
- Verify network access in MongoDB Atlas
- Whitelist your IP address

### Gemini API Error
- Verify API key is correct
- Check quota limits in Google AI Studio
- Ensure API is enabled

### File Upload Error
- Check file size (< 10MB)
- Verify file type (JPEG, PNG, GIF, WebP)
- Ensure `uploads/` directory exists

## 🤝 Contributing

Contributions welcome! Please follow these steps:

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📝 License

MIT License - see LICENSE file for details

## 👥 Authors

- Your Name - Initial work

## 🙏 Acknowledgments

- Google Gemini AI for intelligent processing
- MongoDB Atlas for database hosting
- React.js and Vite for frontend framework
- Tailwind CSS for styling

## 📧 Contact

For questions or support, please open an issue or contact:
- Email: your.email@example.com
- GitHub: [@yourusername](https://github.com/yourusername)

---

**Made with ❤️ for Campus Community**
