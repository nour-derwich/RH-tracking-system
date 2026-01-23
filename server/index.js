// index.js (main server file)
import express from "express";
import dotenv from "dotenv";
import { connectDB, sequelize } from "./config/connectDB.js";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();
dotenv.config();
const port = process.env.PORT || 8080;

// Database connection
await connectDB();

// Import models AFTER database connection
import { initAssociations } from './models/InitAssociations.js';

// Call initAssociations first
initAssociations();

// Import models index which will handle the actual association initialization
import './models/index.js';

// Sync models
try {
  if (process.env.NODE_ENV === 'development') {
    await sequelize.sync({ alter: true });
    console.log('✅ Database models synchronized (development mode)');
  } else {
    await sequelize.sync();
    console.log('✅ Database models synchronized (production mode)');
  }
} catch (error) {
  console.error('❌ Error syncing database:', error.message);
  process.exit(1);
}

// ... rest of your server code remains the same

// Middleware
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(cookieParser());

// Import routes
import jobRoutes from "./routes/jobRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import applicationRoutes from "./routes/applicationRoutes.js";
import recruiterRoutes from "./routes/recruiterRoutes.js";
import fileUploadRoute from './routes/fileUploadRoute.js';
import authRoutes from './routes/Auth.js';

// Use routes
app.use("/jobs", jobRoutes);
app.use("/users", userRoutes);
app.use("/applications", applicationRoutes);
app.use("/recruiters", recruiterRoutes);
app.use("/files", fileUploadRoute);
app.use("/auth", authRoutes);

// Health check
app.get("/health", (req, res) => {
  res.status(200).json({ 
    status: "healthy", 
    database: "connected",
    timestamp: new Date().toISOString()
  });
});

// Root route
app.get("/", (req, res) => {
  res.json({ 
    message: "Job Application Tracking System API",
    version: "1.0.0"
  });
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Internal server error'
  });
});

// 404 handler
app.use("*", (req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

// Start server
app.listen(port, () => {
  console.log(`✅ Server running on port ${port}`);
  console.log(`🌐 Environment: ${process.env.NODE_ENV || 'development'}`);
});