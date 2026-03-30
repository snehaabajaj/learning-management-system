import "dotenv/config"
import express from "express"
import { sequelize } from "./models/index.js"
import authRouter from "./routes/authRoute.js"
import cookieParser from "cookie-parser"
import cors from "cors"
import userRouter from "./routes/userRoute.js"
import courseRouter from "./routes/courseRoute.js"
import reviewRouter from "./routes/reviewRoute.js"
import paymentRouter from "./routes/paymentRoute.js"
import helmet from "helmet"
import rateLimit from "express-rate-limit"
import enrollRouter from "./routes/enrollRoute.js"


const port = process.env.PORT || 8000


const requiredEnv = ['EMAIL', 'EMAIL_PASS'];
const missingEnv = requiredEnv.filter(key => !process.env[key]);
if (missingEnv.length > 0) {
    console.warn(`[WARNING] Missing environment variables: ${missingEnv.join(', ')}`);
    console.warn(`[WARNING] Some features (Email) may not work correctly.`);
}
const app = express()


if (process.env.NODE_ENV === 'production') {
    app.set('trust proxy', 1)
}


app.use(
    helmet({
        crossOriginResourcePolicy: { policy: "cross-origin" },  // ALLOW external domains to load resources like videos
        crossOriginOpenerPolicy: { policy: "same-origin-allow-popups" },
    })
);

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}))

// Rate limiter: basic protection against brute-force & DOS-ish requests
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    standardHeaders: true,
    legacyHeaders: false,
})
app.use(limiter)

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cookieParser())

// routes middleware
app.use("/public", express.static("public"))

app.use("/api/auth", authRouter)
app.use("/api/user", userRouter)
app.use("/api/course", courseRouter)
app.use("/api/review", reviewRouter)
app.use("/api/payment", paymentRouter)
app.use("/api/enroll", enrollRouter)

// Multer & general error handler — must be last
app.use((err, req, res, next) => {
    if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({ message: 'File too large. Maximum size is 100MB.' })
    }
    if (err.message && err.message.includes('Invalid file type')) {
        return res.status(400).json({ message: err.message })
    }
    console.error(err)
    res.status(500).json({ message: err.message || 'Internal server error' })
})

app.get("/", (req, res) => {
    res.send("Hello From Server")
})

app.listen(port, async () => {
    console.log("Server Started on port", port)
    try {
        await sequelize.authenticate()
        console.log("SQL Database Authenticated");
        
        // Sync tables without dropping existing data 
        // Force:true drops tables. Alter:true modifies columns.
        await sequelize.sync({ alter: true });
        console.log("SQL Database schemas synchronized");
    } catch (e) {
        console.error("SQL Connection Error", e)
    }
})