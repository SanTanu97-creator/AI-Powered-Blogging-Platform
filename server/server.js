import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import "dotenv/config";

//Local imports
import connectDB from "./configs/db.js";
import adminRouter from "./routes/adminRoutes.js";
import blogRouter from "./routes/blogRoutes.js";
import errorHandler from "./middlewares/errorHandler.js";

const app = express();
await connectDB();

const PORT = process.env.PORT || 3000;

// Middlewares
// Security headers
app.use(helmet());

// CORS
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

// Rate limiter
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: "Too many requests, try again later.",
});
app.use(limiter);

app.use(express.json());

// Routes
app.get("/", (req, res) => {
  res.send("API is working");
});

app.use("/api/admin", adminRouter);
app.use("/api/blog", blogRouter);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

export default app;
