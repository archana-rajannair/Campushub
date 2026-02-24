import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { GoogleGenerativeAI } from '@google/generative-ai';

// ES module dirname fix
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI;
mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

mongoose.connection.on('error', (err) => {
  console.error('MongoDB error:', err);
});

// Notice Schema
const noticeSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxLength: 200
  },
  summary: {
    type: [String],
    required: true
  },
  deadline: {
    type: String,
    default: "Not specified"
  },
  category: {
    type: String,
    enum: ['Alert', 'Event', 'Exam', 'Sports', 'Placement', 'General'],
    default: 'General'
  },
  verified: {
    type: Boolean,
    default: false
  },
  imageUrl: {
    type: String,
    required: true
  },
  addToCalendar: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  metadata: {
    extractedText: String,
    processingTime: Number
  }
});

const Notice = mongoose.model('Notice', noticeSchema);

// Multer Configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});

const upload = multer({
  storage,
  limits: { 
    fileSize: 10 * 1024 * 1024  // 10 MB
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const mimetype = allowedTypes.test(file.mimetype);
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    
    if (mimetype && extname) {
      return cb(null, true);
    }
    cb(new Error('Only image files allowed!'));
  }
});

// Google Gemini AI Configuration
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

// Helper function to convert file to base64
function fileToGenerativePart(filePath, mimeType) {
  return {
    inlineData: {
      data: Buffer.from(fs.readFileSync(filePath)).toString('base64'),
      mimeType
    }
  };
}

// Helper function to categorize notice
function categorizeNotice(title, summary) {
  const text = `${title} ${summary.join(' ')}`.toLowerCase();
  
  if (text.includes('exam') || text.includes('test') || text.includes('assessment')) 
    return 'Exam';
  
  if (text.includes('placement') || text.includes('job') || text.includes('recruit')) 
    return 'Placement';
  
  if (text.includes('sport') || text.includes('tournament') || text.includes('match')) 
    return 'Sports';
  
  if (text.includes('event') || text.includes('fest') || text.includes('workshop')) 
    return 'Event';
  
  if (text.includes('urgent') || text.includes('important') || text.includes('alert')) 
    return 'Alert';
  
  return 'General';
}

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// API Routes

// GET /api/notices - Fetch all notices
app.get('/api/notices', async (req, res) => {
  try {
    const notices = await Notice.find().sort({ createdAt: -1 }).limit(50);
    res.json(notices);
  } catch (error) {
    console.error('Error fetching notices:', error);
    res.status(500).json({ error: 'Failed to fetch notices' });
  }
});

// POST /api/notices/upload - Upload and process poster with AI
app.post('/api/notices/upload', upload.single('poster'), async (req, res) => {
  const startTime = Date.now();
  
  try {
    // Validate file upload
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const filePath = req.file.path;
    const mimeType = req.file.mimetype;

    console.log(`📤 Processing file: ${req.file.filename}`);

    // Convert image to base64 for Gemini AI
    const imagePart = fileToGenerativePart(filePath, mimeType);

    // AI Prompt
    const prompt = `
Analyze this campus notice/poster image and extract information in JSON format.

Return ONLY a valid JSON object:
{
  "title": "Main title or event name",
  "summary": ["key point 1", "key point 2"],
  "deadline": "YYYY-MM-DD or 'Not specified'",
  "extractedText": "Full text from the poster"
}

Rules:
- Extract 2-3 most important points for summary
- If no specific date, use "Not specified"
- Return ONLY JSON, no markdown or extra text
`;

    // Call Gemini AI
    console.log('🤖 Calling Gemini AI...');
    const result = await model.generateContent([prompt, imagePart]);
    const response = await result.response;
    let text = response.text();

    console.log('🔍 AI Response received');

    // Clean and parse AI response
    let jsonText = text.replace(/```json\s*/g, '').replace(/```\s*/g, '').trim();
    
    // Extract JSON object if embedded
    const jsonMatch = jsonText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      jsonText = jsonMatch[0];
    }

    let aiData;
    try {
      aiData = JSON.parse(jsonText);
    } catch (parseError) {
      console.error('JSON Parse Error:', parseError);
      console.error('Raw text:', text);
      
      // Clean up file
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
      
      return res.status(500).json({
        error: 'Failed to process poster',
        message: 'AI returned invalid JSON format. Please try again.'
      });
    }

    // Validate AI response
    if (!aiData.title || !aiData.summary || !aiData.deadline) {
      throw new Error('AI response missing required fields');
    }

    // Ensure summary is array
    if (!Array.isArray(aiData.summary)) {
      aiData.summary = [aiData.summary];
    }

    // Categorize notice
    const category = categorizeNotice(aiData.title, aiData.summary);
    const verified = (category === 'Alert' || category === 'Exam');
    const addToCalendar = (category === 'Event' || aiData.deadline !== 'Not specified');

    // Create Notice document
    const notice = new Notice({
      title: aiData.title,
      summary: aiData.summary,
      deadline: aiData.deadline,
      category,
      verified,
      imageUrl: `/uploads/${req.file.filename}`,
      addToCalendar,
      metadata: {
        extractedText: aiData.extractedText || '',
        processingTime: Date.now() - startTime
      }
    });

    // Save to MongoDB
    await notice.save();

    console.log(`✅ Notice created: ${notice.title}`);
    console.log(`⏱️  Processing time: ${Date.now() - startTime}ms`);

    res.status(201).json({
      success: true,
      data: notice
    });

  } catch (error) {
    console.error('Error processing poster:', error);
    
    // Clean up uploaded file on error
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    
    res.status(500).json({
      error: 'Failed to process poster',
      message: error.message
    });
  }
});

// DELETE /api/notices/:id - Delete a notice
app.delete('/api/notices/:id', async (req, res) => {
  try {
    const notice = await Notice.findByIdAndDelete(req.params.id);
    
    if (!notice) {
      return res.status(404).json({ error: 'Notice not found' });
    }

    // Delete associated image file
    const imagePath = path.join(__dirname, notice.imageUrl);
    if (fs.existsSync(imagePath)) {
      fs.unlinkSync(imagePath);
    }

    res.json({ success: true, message: 'Notice deleted' });
  } catch (error) {
    console.error('Error deleting notice:', error);
    res.status(500).json({ error: 'Failed to delete notice' });
  }
});

// GET /api/health - Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'Server is running',
    timestamp: new Date().toISOString(),
    mongodb: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
