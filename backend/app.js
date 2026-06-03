import express from "express"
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
import progressRouter from "./routes/progressRoute.js"
import certificateRouter from "./routes/certificateRoute.js"

const app = express()



if (process.env.NODE_ENV === 'production') {
    app.set('trust proxy', 1)
}

app.use(
    helmet({
        crossOriginResourcePolicy: { policy: "cross-origin" },
        crossOriginOpenerPolicy: { policy: "same-origin-allow-popups" },
    })
)

app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
}))

if (process.env.NODE_ENV === 'production') {
    const limiter = rateLimit({
        windowMs: 15 * 60 * 1000,
        max: 100,
        standardHeaders: true,
        legacyHeaders: false,
    })
    app.use(limiter)
}

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())

app.use("/public", express.static("public"))

app.get("/", (req, res) => {
    res.send("Hello From Server")
})

app.use("/api/auth", authRouter)
app.use("/api/user", userRouter)
app.use("/api/course", courseRouter)
app.use("/api/review", reviewRouter)
app.use("/api/payment", paymentRouter)
app.use("/api/enroll", enrollRouter)
app.use("/api/progress", progressRouter)
app.use("/api/certificates", certificateRouter)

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

export default app
