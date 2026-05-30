import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes';
import collegeRoutes from './routes/collegeRoutes';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: '*', // Allow all origins for the MVP development environment
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// Request logger middleware
app.use((req: Request, _res: Response, next: NextFunction) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Health check endpoint
app.get('/health', (_req: Request, res: Response) => {
  res.status(200).json({ status: 'ok', timestamp: new Date() });
});

// Mount Routes
app.use('/api/auth', authRoutes);
app.use('/api/colleges', collegeRoutes);

// 404 Route handler
app.use((req: Request, res: Response) => {
  // If browser navigation accepts HTML, serve a beautiful styled page
  if (req.accepts('html')) {
    res.status(404).send(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>404 - API Endpoint Not Found</title>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;900&display=swap" rel="stylesheet">
        <style>
          body {
            background-color: #030712;
            color: #f3f4f6;
            font-family: 'Inter', system-ui, sans-serif;
            display: flex;
            align-items: center;
            justify-content: center;
            height: 100vh;
            margin: 0;
            text-align: center;
            background-image: 
              radial-gradient(at 0% 0%, rgba(99, 102, 241, 0.15) 0px, transparent 50%),
              radial-gradient(at 100% 100%, rgba(168, 85, 247, 0.15) 0px, transparent 50%);
          }
          .container {
            max-width: 500px;
            padding: 2.5rem;
            background: rgba(17, 24, 39, 0.6);
            border: 1px solid rgba(255, 255, 255, 0.08);
            border-radius: 1.5rem;
            box-shadow: 0 20px 50px -12px rgba(0, 0, 0, 0.5);
            backdrop-filter: blur(16px);
            -webkit-backdrop-filter: blur(16px);
          }
          .icon {
            font-size: 3rem;
            margin-bottom: 1rem;
          }
          h1 {
            font-size: 5rem;
            margin: 0 0 1rem;
            background: linear-gradient(135deg, #6366f1, #a855f7);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            font-weight: 900;
            line-height: 1;
            letter-spacing: -0.05em;
          }
          h2 {
            font-size: 1.25rem;
            margin: 0 0 0.75rem;
            color: #ffffff;
            font-weight: 700;
          }
          p {
            font-size: 0.875rem;
            color: #9ca3af;
            margin: 0 0 2rem;
            line-height: 1.6;
          }
          .btn-group {
            display: flex;
            gap: 1rem;
            justify-content: center;
          }
          a {
            display: inline-block;
            padding: 0.75rem 1.5rem;
            border-radius: 0.75rem;
            text-decoration: none;
            font-size: 0.875rem;
            font-weight: 600;
            transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
          }
          .btn-primary {
            background: #6366f1;
            color: white;
            box-shadow: 0 10px 15px -3px rgba(99, 102, 241, 0.3);
          }
          .btn-primary:hover {
            background: #4f46e5;
            transform: translateY(-2px);
          }
          .btn-secondary {
            background: rgba(255, 255, 255, 0.05);
            color: #d1d5db;
            border: 1px solid rgba(255, 255, 255, 0.08);
          }
          .btn-secondary:hover {
            background: rgba(255, 255, 255, 0.1);
            color: white;
            transform: translateY(-2px);
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="icon">🛰️</div>
          <h1>404</h1>
          <h2>Endpoint Not Found</h2>
          <p>You've reached the CampusSphere API gateway. The requested path is not registered or has been moved.</p>
          <div class="btn-group">
            <a href="http://localhost:3000" class="btn-primary">Go to Frontend Portal</a>
            <a href="/api/colleges" class="btn-secondary">View API Catalog</a>
          </div>
        </div>
      </body>
      </html>
    `);
    return;
  }

  // Fallback to JSON for REST API requests
  res.status(404).json({ error: 'Endpoint not found' });
});

// Error handling middleware
app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  console.error('Unhandled Server Error:', err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error occurred'
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 College Discovery API Server is running on http://localhost:${PORT}`);
});
