const mongoose = require("mongoose")
const express = require("express")
require("dotenv/config")
const userRoute = require("./Routes/userRoute")
const blogRoute = require("./Routes/blogRoute")
const cors = require("cors")

const app = express()

app.use(express.json())

const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:5175",
    "http://localhost:5176",
];

app.use(
    cors({
        origin: function (origin, callback) {
            // allow requests with no origin (like mobile apps, curl)
            if (!origin || allowedOrigins.includes(origin)) {
                callback(null, true);
            } else {
                callback(new Error("CORS not allowed for this origin"));
            }
        },
        methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"],
        credentials: true,
    })
);

app.get("/", (req, res) => {
    res.send("Hello World")
})

app.use("/api/user", userRoute)
app.use("/api/blog", blogRoute)

app.listen(process.env.PORT)

async function DB() {
    try {
        const res = await mongoose.connect(process.env.DB)
        const data = await res.STATES.connected
        console.log(data);

    } catch (error) {
        console.log(error.message);

    }
}
DB()